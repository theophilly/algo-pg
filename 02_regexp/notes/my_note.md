## RegExp Flags

| Flag | Description                                               |
| ---- | --------------------------------------------------------- |
| `g`  | Performs a global match (find all)                        |
| `i`  | Performs case-insensitive matching                        |
| `d`  | Performs substring matches (new 2022)                     |
| `m`  | Performs multiline matching                               |
| `s`  | Allows `.` (dot) to match line terminators (new 2018)     |
| `u`  | Enables Unicode support (new 2015)                        |
| `v`  | Upgrade to the `u` flag for better Unicode support (2025) |
| `y`  | Performs a “sticky” search (new 2015)                     |

Example:

```js
// global + case-insensitive
const re = /hello/gi;
```

---

## Metacharacter Reference

Metacharacters are characters with special meaning in a regular expression.  
They are interpreted by the regex engine as commands or shorthands, not as
literal characters. This can used as a shorthand for pattern matching.
For example this following regexp matches number from 0 - 9

```js
let pos = msg.match(/[0-9]/);
```

This matches the first occurence of a number. A Metacharacters for digit can be
used to achieve this as well

```js
let pos = msg.match(/\d/);
```

Below are some of the most common Metacharacter and simple usage

### Alternation `a|b`

Matches **either** `a` or `b`.

```js
let msg = "I have a cat";
let pos = msg.match(/cat|dog/); // ["cat"]
```

### Wildcard `.`

Matches **any single character** except line terminators (unless the `s` flag is used).

```js
let msg = "cat";
let pos = msg.match(/c.t/); // ["cat"]
```

### Word characters `\w`

Matches **word characters**: letters, digits and underscore (`[A-Za-z0-9_]`).

```js
let msg = "hello_123";
let pos = msg.match(/\w+/); // ["hello_123"]
```

### Non‑word characters `\W`

Matches characters that are **not** word characters.

```js
let msg = "hello!";
let pos = msg.match(/\W+/); // ["!"]
```

### Digits `\d`

Matches **digits** `0–9`.

```js
let msg = "There are 42 cats";
let pos = msg.match(/\d+/); // ["42"]
```

### Non‑digits `\D`

Matches characters that are **not** digits.

```js
let msg = "abc123";
let pos = msg.match(/\D+/); // ["abc"]
```

### Whitespace `\s`

Matches **whitespace** characters: space, tab, newline, etc.

```js
let msg = "hello world";
let pos = msg.match(/\s+/); // [" "]
```

### Non‑whitespace `\S`

Matches characters that are **not** whitespace.

```js
let msg = " hi ";
let pos = msg.match(/\S+/); // ["hi"]
```

## RegExp Quantifiers

Quantifiers are used to define **how many** characters (or groups) a pattern should match.

For example, the following regexp matches a **single** digit from `0–9` and stops at the first digit:

```js
let msg = "There are 42 cats";
let pos = msg.match(/[0-9]/); // ["4"]
```

By adding a quantifier, we can specify how many characters to match in a row.  
In the updated example below, `+` means “one or more”, so the regex will keep
matching **continuous digits** until it reaches a non‑digit character:

```js
let msg = "There are 42 cats";
let pos = msg.match(/[0-9]+/); // ["42"]
```

Common quantifiers:

### `*` — 0 or more times

Matches the pattern **zero or more** times (it can match an empty string).

```js
let msg = "haaa!";
let pos = msg.match(/ha*/); // ["haaa"]
```

### `+` — 1 or more times

Matches the pattern **one or more** times.

```js
let msg = "haaa!";
let pos = msg.match(/ha+/); // ["haaa"]
```

### `?` — 0 or 1 time (optional)

Makes the preceding pattern **optional**.

```js
let msg = "color";
let pos = msg.match(/colou?r/); // ["color"]
```

### `{n}` — exactly `n` times

Matches the pattern **exactly `n` times**.

```js
let msg = "12345";
let pos = msg.match(/\d{3}/); // ["123"]
```

### `{n,}` — at least `n` times

Matches the pattern **`n` or more times**.

```js
let msg = "12345";
let pos = msg.match(/\d{2,}/); // ["12345"]
```

### `{n,m}` — between `n` and `m` times

Matches the pattern **between `n` and `m` times** (inclusive).

```js
let msg = "12345";
let pos = msg.match(/\d{2,4}/); // ["1234"]
```

## RegExp Assertions

Assertions are like metacharacters, but they match **positions or conditions**
instead of actual characters. They are often used for boundaries and
lookarounds.

### Start and end of string: `^` and `$`

- `^` asserts the **start** of the string.
- `$` asserts the **end** of the string.

```js
let msg = "catfish";
let pos = msg.match(/^cat/); // ["cat"] (only if "cat" is at start)
```

```js
let msg = "my favorite cat";
let pos = msg.match(/cat$/); // ["cat"] (only if "cat" is at end)
```

> Note: `^` at the **start of the pattern** is an anchor assertion.  
> Inside a character class like `[^a]`, it has a different meaning: it negates
> the class and is **not** an assertion.

```js
let msg = "cat";
let pos = msg.match(/[^c]/); // ["a"] (any char that is NOT "c")
```

### Lookahead assertions: `(?=...)` and `(?!...)`

- `(?=...)` — **positive lookahead**: the pattern must be followed by `...`.
- `(?!...)` — **negative lookahead**: the pattern must _not_ be followed by `...`.

```js
let msg = "foo123";
let pos = msg.match(/\w+(?=\d+)/); // ["foo"] (word chars followed by digits)
```

```js
let msg = "foobar";
let pos = msg.match(/foo(?!bar)/); // null (because "foo" IS followed by "bar")
```

### Lookbehind assertions: `(?<=...)` and `(?<!...)`

(Supported in modern JS engines.)

- `(?<=...)` — **positive lookbehind**: must be preceded by `...`.
- `(?<!...)` — **negative lookbehind**: must _not_ be preceded by `...`.

```js
let msg = "USD100";
let pos = msg.match(/(?<=USD)\d+/); // ["100"] (digits after "USD")
```

```js
let msg = "EUR100";
let pos = msg.match(/(?<!USD)\d+/); // ["100"] (digits NOT preceded by "USD")
```

## Character Classes

Character classes are one or more characters enclosed in square brackets `[]`.
They let you define **sets or ranges** of characters to match.

For example, the pattern below matches any single digit in the range `0–9`:

```js
let msg = "There are 42 cats";
let pos = msg.match(/[0-9]/); // ["4"]
```

Below are other examples and usages of character classes.

### Simple set `[abc]`

Matches **any one** of the listed characters.

```js
let msg = "I like tea";
let pos = msg.match(/[aeiou]/); // ["i"] (first vowel)
```

### Ranges `[a-z]`

Matches any character **within a range**.

```js
let msg = "abc123";
let pos = msg.match(/[a-z]/); // ["a"]
```

You can also combine ranges:

```js
let msg = "Hello_123";
let pos = msg.match(/[A-Za-z]/); // ["H"]
```

### Negated class `[^...]`

Matches any character **not** in the brackets.

```js
let msg = "abc123";
let pos = msg.match(/[^0-9]/); // ["a"] (first non‑digit)
```

### Mixing literals and ranges

You can mix individual characters and ranges in the same class.

```js
let msg = "x9z";
let pos = msg.match(/[xyz0-9]/); // ["x"]
```

## Group

Groups let you treat part of a pattern as a **single unit**.  
They are written with parentheses `(...)` and can be capturing or non‑capturing.

### Capturing group `( ... )`

Capturing groups store the part of the string that matched the group.

```js
let msg = "I have a cat and a dog";
let pos = msg.match(/(cat|dog)/); // ["cat", "cat"]
```

Here:
- The full match is `"cat"`.
- The first capture group is also `"cat"` (the part that matched `(cat|dog)`).

You can have multiple groups:

```js
let msg = "Order #1234 is paid";
let pos = msg.match(/Order #(\d+) is (paid|pending)/);
// ["Order #1234 is paid", "1234", "paid"]
```

### Non‑capturing group `(?: ... )`

Sometimes you want to **group for structure/alternation** but do not need the
captured value. Use `(?:...)` for that.

```js
let msg = "Mr. John";
let pos = msg.match(/(?:Mr|Ms)\. \w+/); // ["Mr. John"]
```

### Using quantifiers on groups

Quantifiers can apply to a whole group, not just a single character.

```js
let msg = "hahaha!";
let pos = msg.match(/(ha)+/); // ["hahaha", "ha"]
```

Here `(ha)+` means “repeat the group `ha` one or more times”.

Compare with:

```js
let msg = "hahaha!";
let pos = msg.match(/ha+/); // ["haaaa"] if msg was "haaaa"
```

In `ha+`, only the `a` is repeated, not the whole `ha`.

#### Matching at least a specific number of groups

You can also say “match this group **at least `n` times**” using `{n,}`.

```js
let msg = "hahaha!";
let pos = msg.match(/(ha){3,}/); // ["hahaha", "ha"]
```

Here `(ha){3,}` means “`ha` repeated 3 or more times”.

Another example with words:

```js
let msg = "one two three four";
let pos = msg.match(/(\w+\s+){2,}/); // ["one two three ", "three "]
```

This roughly means “at least 2 words followed by space”.

### Groups with lookaheads / lookbehinds

You can combine groups with assertions to create precise searches.

**Group inside a lookahead:**

```js
let msg = "foo123 bar456";
let pos = msg.match(/\w+(?=\s+(bar\d+))/);
// ["foo123", "bar456"]
// full match: "foo123" (word chars before the space)
// group 1: "bar456" (matched inside the lookahead)
```

**Capturing with lookbehind:**

```js
let msg = "USD100 EUR200";
let pos = msg.match(/(?<=USD)(\d+)/); // ["100", "100"]
```

Here:
- `(?<=USD)` is a lookbehind that checks that the digits are preceded by `"USD"`.
- `(\d+)` is a capturing group for the number itself.
