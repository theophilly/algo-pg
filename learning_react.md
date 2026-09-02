# React Hooks: Understanding useEffect, useMemo, and useCallback

## Version 1: Using useEffect + State

```javascript
function Dashboard({ users }) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);

  // Re-filter users whenever query changes
  useEffect(() => {
    const result = users.filter((u) => u.name.includes(query)); // Heavy
    setFiltered(result);
  }, [query, users]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <UserList users={filtered} />
    </div>
  );
}
```

### What Happens

1. User types a letter → Component renders (with old filtered data).
2. After paint, useEffect runs → filters → calls setFiltered.
3. Component re-renders again with updated filtered list.

### Implication

- Two renders for each keystroke.
- For large lists, expensive filtering runs after every keystroke.

## One useEffect Per Synchronization Process

React does not forbid combining unrelated work into one `useEffect`.

```javascript
useEffect(() => {
  const subscription = AppState.addEventListener("change", handleChange);

  analytics.trackScreen("Home");

  return () => {
    subscription.remove();
  };
}, []);
```

In this example, it would probably behave as expected. The reason to avoid combining them is separation of responsibilities.

The AppState subscription is one synchronization process:

```javascript
useEffect(() => {
  const subscription = AppState.addEventListener("change", handleChange);

  return () => subscription.remove();
}, []);
```

Analytics tracking is another synchronization process:

```javascript
useEffect(() => {
  analytics.trackScreen("Home");
}, []);
```

These two things are unrelated. Keeping them separate becomes important when their dependencies change differently later.

```javascript
useEffect(() => {
  analytics.trackScreen(route.name);
}, [route.name]);
```

The AppState subscription still does not depend on `route.name`:

```javascript
useEffect(() => {
  const subscription = AppState.addEventListener("change", handleChange);

  return () => subscription.remove();
}, []);
```

If they were combined, changing `route.name` would also tear down and recreate the AppState subscription:

```javascript
useEffect(() => {
  const subscription = AppState.addEventListener("change", handleChange);

  analytics.trackScreen(route.name);

  return () => subscription.remove();
}, [route.name]);
```

Now every route change causes this:

```text
route changes
  -> effect cleanup
  -> subscription.remove()
  -> effect runs again
  -> AppState.addEventListener()
  -> analytics.trackScreen()
```

The AppState subscription had nothing to do with `route.name`, but it is now coupled to that dependency.

A better rule:

```text
One effect should represent one synchronization process.
```

This is usually better than trying to minimize the number of effects:

```javascript
function HomeScreen() {
  // App lifecycle synchronization
  useEffect(() => {
    const subscription = AppState.addEventListener("change", handleChange);

    return () => subscription.remove();
  }, []);

  // Analytics synchronization
  useEffect(() => {
    analytics.trackScreen("Home");
  }, []);

  // WebSocket synchronization
  useEffect(() => {
    const socket = connectSocket();

    return () => socket.disconnect();
  }, []);

  // Keyboard synchronization
  useEffect(() => {
    const listener = Keyboard.addListener("keyboardDidShow", handleKeyboard);

    return () => listener.remove();
  }, []);
}
```

Four independent effects can be better designed than one large effect.

So when people say "too many `useEffect`s are bad," do not treat it as a simple count:

```text
15 useEffects = bad
3 useEffects = good
```

A component with many legitimate independent synchronization processes can be fine.

The bigger concern is a chain of effects that manage React's own data flow:

```javascript
useEffect(() => setB(calculateB(a)), [a]);
useEffect(() => setC(calculateC(b)), [b]);
useEffect(() => setD(calculateD(c)), [c]);
```

Those usually suggest derived data should be calculated during render or with `useMemo`, instead of being pushed through state and effects.

## Version 2: Using useMemo

```javascript
function Dashboard({ users }) {
  const [query, setQuery] = useState("");

  // Compute filtered list during render, but only when query/users change
  const filtered = useMemo(() => {
    return users.filter((u) => u.name.includes(query)); // Heavy
  }, [users, query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <UserList users={filtered} />
    </div>
  );
}
```

### What Happens

1. User types a letter → Component renders once.
2. useMemo checks dependencies:
   - If query changed → recalculate filter once.
   - If not → reuse previous filtered result.
3. Render completes with correct filtered list already available.

### Implication

- One render per keystroke (no flicker).
- Expensive calculation runs only when necessary.

This is why useMemo feels like adding "derived state" without actually adding state.
You get a stable cached value without the complexity of another setState.

## Primitive Values vs Object References

Not every derived value needs `useMemo`.

For example:

```javascript
const total = price * quantity;
```

This recalculates on every render, but that is usually fine because `total` is a primitive number.

```javascript
300 === 300; // true
"Taylor Swift" === "Taylor Swift"; // true
```

Numbers, strings, booleans, `null`, and `undefined` are compared by value. So simple derived primitives are normally safe to compute directly during render:

```javascript
const fullName = firstName + " " + lastName;
const total = price * quantity;
const isAvailable = stock > 0;
```

Reference stability matters more when the derived value is an object, array, or function.

```javascript
const user = {
  firstName,
  lastName,
};
```

Every render creates a new object:

```javascript
const a = { name: "Taylor" };
const b = { name: "Taylor" };

a === b; // false
```

Same contents, different references.

That can matter in a dependency array:

```javascript
const user = {
  firstName,
  lastName,
};

useEffect(() => {
  // Runs on every render because user is a new object each time
}, [user]);
```

It can also matter when passing the object to a memoized child:

```javascript
const user = {
  firstName,
  lastName,
};

return <MemoizedProfile user={user} />;
```

Even if `firstName` and `lastName` did not change, React sees a new `user` reference on every render, so `React.memo` cannot skip the child render based on that prop.

This is where `useMemo` can be useful:

```javascript
const user = useMemo(() => {
  return {
    firstName,
    lastName,
  };
}, [firstName, lastName]);
```

Now `user` keeps the same reference until `firstName` or `lastName` changes.

Avoid using state and effect just to create derived data:

```javascript
const [user, setUser] = useState({});

useEffect(() => {
  setUser({ firstName, lastName });
}, [firstName, lastName]);
```

If reference stability actually matters, `useMemo` is usually the better tool than another state variable plus `useEffect`.

But do not automatically use `useMemo` for every object or array. Creating small objects is cheap. Reference stability becomes important mainly when the reference is used in effect dependencies, memoized children, or other memoization dependencies.

## The Problem useCallback Solves

In React, functions are recreated on every render:

```javascript
const handleSelect = (user) => console.log(user.name);
```

Even if the function does the same thing, React sees it as a new function reference every render.

If you pass that function as a prop to a child, the child re-renders unnecessarily (unless it ignores props changes).

```javascript
const UserList = React.memo(function UserList({ users, onSelect }) {
  console.log("UserList rendered");
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} onClick={() => onSelect(user)}>
          {user.name}
        </li>
      ))}
    </ul>
  );
});

function Dashboard({ users }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return users.filter((u) => u.name.includes(query)); // heavy calc
  }, [users, query]);

  const handleSelect = useCallback((user) => {
    console.log("Selected:", user.name);
  }, []);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <UserList users={filtered} onSelect={handleSelect} />
    </div>
  );
}
```

### Benefits of useCallback

- Stabilizes function references.
- Prevents unnecessary child re-renders.
