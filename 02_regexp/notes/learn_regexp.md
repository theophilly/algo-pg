## RegExp Flags

| Flag | Description                                                  |
|------|--------------------------------------------------------------|
| `g`  | Performs a global match (find all)                           |
| `i`  | Performs case-insensitive matching                           |
| `d`  | Performs substring matches (new 2022)                        |
| `m`  | Performs multiline matching                                  |
| `s`  | Allows `.` (dot) to match line terminators (new 2018)       |
| `u`  | Enables Unicode support (new 2015)                           |
| `v`  | Upgrade to the `u` flag for better Unicode support (2025)   |
| `y`  | Performs a “sticky” search (new 2015)                        |

Example:

```js
// global + case-insensitive
const re = /hello/gi;
```

---

## Metacharacter Reference

Metacharacters are characters with special meaning in a regular expression.  
They are interpreted by the regex engine as commands or shorthands, not as
literal characters.

### 1. Character matching

- `.` — any single character (except newline, unless `s` flag is used)

```js
/c.t/.test("cat");   // true
/c.t/.test("cut");   // true
/c.t/.test("coat");  // false
```

### 2. Character classes

- `[abc]` — any one of the listed characters
- `[^abc]` — any character *except* those listed
- `[a-z]` — range (any lowercase letter from a to z)

```js
/gr[ae]y/.test("gray"); // true
/gr[ae]y/.test("grey"); // true
/[^0-9]/.test("9");     // false (9 is excluded)
```

### 3. Quantifiers

- `*` — 0 or more times
- `+` — 1 or more times
- `?` — 0 or 1 time (optional)
- `{n}` — exactly `n` times
- `{n,}` — at least `n` times
- `{n,m}` — between `n` and `m` times (inclusive)

```js
/ha*/.test("h");       // true  ("a" zero times)
/ha*/.test("haa");     // true
/ha+/.test("h");       // false (needs at least one "a")
/colou?r/.test("color");   // true
/colou?r/.test("colour");  // true
/^\d{3}$/.test("123");     // true (exactly 3 digits)
```

### 4. Anchors (position, not characters)

- `^` — start of string (or line with `m` flag)
- `$` — end of string (or line with `m` flag)

```js
/^Hello/.test("Hello world");     // true
/world$/.test("Hello world");     // true
/^world/.test("Hello world");     // false
```

### 5. Word boundaries

- `\b` — word boundary (between word and non-word char)
- `\B` — non-word boundary

```js
/\bcat\b/.test("a cat here");     // true
/\bcat\b/.test("concatenate");    // false
/\Bcat\B/.test("concatenate");    // true ("cat" inside the word)
```

### 6. Grouping and alternation

- `(...)` — capturing group
- `(?:...)` — non‑capturing group
- `|` — OR (alternation)

```js
const re = /(cat|dog)/;
re.test("I have a cat");   // true

const nameRe = /(?:Mr|Ms)\. \w+/;
nameRe.test("Mr. John");   // true
```

### 7. Lookarounds (JS, ES2018+)

- `(?=...)` — positive lookahead (must be followed by ...)
- `(?!...)` — negative lookahead (must *not* be followed by ...)
- `(?<=...)` — positive lookbehind (must be preceded by ...)
- `(?<!...)` — negative lookbehind (must *not* be preceded by ...)

```js
/foo(?=bar)/.test("foobar");   // true  ("foo" followed by "bar")
/foo(?!bar)/.test("foobaz");   // true  ("foo" not followed by "bar")
/(?<=USD)\d+/.test("USD100");  // true  (digits preceded by "USD")
```

### 8. Shorthand character classes

- `\d` — digit, `[0-9]`
- `\D` — non‑digit, `[^0-9]`
- `\w` — word character, `[A-Za-z0-9_]`
- `\W` — non‑word character, `[^A-Za-z0-9_]`
- `\s` — whitespace, `[ \t\r\n\f]`
- `\S` — non‑whitespace

```js
/\d+/.test("123");      // true
/\D+/.test("abc");      // true
/\w+/.test("hello_1");  // true
/\s+/.test(" \n");      // true
```
