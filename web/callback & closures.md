
# JavaScript Day 3 – Callbacks, Higher-Order Functions & Closures

## Topics Covered

1. Callback Functions
2. Higher-Order Functions (HOF)
3. Returning Functions
4. Lexical Environment
5. Closures
6. Difference between `return inner` and `return inner()`
7. Independent Closures

---

# 1. Callback Functions

### Definition

A callback is a function passed as an argument to another function. The receiving function can execute the callback whenever required.

### Example 1: Basic Callback

```javascript
function sample() {
    console.log("This is a callback function.");
}

function display(callback) {
    callback();
}

display(sample);
```

**Output:**

```text
This is a callback function.
```

### Explanation

- `sample` is passed as an argument to `display()`.
- The parameter `callback` receives the `sample` function.
- `callback()` executes the `sample()` function.

### Example 2: Callback with Parameters

```javascript
function add(a, b) {
    return a + b;
}

function calculate(a, b, callback) {
    const result = callback(a, b);
    return result;
}

console.log(calculate(5, 6, add));
```

**Output:**

```text
11
```

### Explanation

- `add` is passed as a callback.
- `callback(a, b)` executes `add(a, b)`.
- The result is returned.

### Important Difference

```javascript
display(sample);   // Passes the function itself
display(sample()); // Executes sample immediately
```

- `sample` → Function reference.
- `sample()` → Function execution.

---

# 2. Higher-Order Functions (HOF)

### Definition

A Higher-Order Function is a function that does at least one of the following:

1. Accepts another function as an argument.
2. Returns another function.

### Example 1: Accepting Another Function

```javascript
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, callback) {
    const sum = callback(a, b);
    const product = multiply(a, b);

    return [sum, product];
}

const result = calculate(5, 6, add);

console.log(result);
```

**Output:**

```text
[11, 30]
```

### Explanation

- `calculate()` accepts a function as an argument.
- `add` is passed as the callback.
- `callback(5, 6)` executes `add(5, 6)`.
- `multiply(5, 6)` calculates the product.
- Both results are returned in an array.

Here, `calculate()` is a Higher-Order Function.

### Example 2: Returning Another Function

```javascript
function createMultiplier(x) {
    return function multiply(y) {
        return x * y;
    };
}

const double = createMultiplier(2);
console.log(double(5));

const triple = createMultiplier(3);
console.log(triple(5));
```

**Output:**

```text
10
15
```

Here, `createMultiplier()` returns another function, so it is also a Higher-Order Function.

---

# 3. Returning a Function

JavaScript allows us to return a function from another function.

There is an important difference between:

- `return inner`
- `return inner()`

## A. return inner

It returns the function itself, without executing it immediately.

### Example

```javascript
function outer() {
    function inner() {
        console.log("Hello");
    }

    return inner;
}

const result = outer();

result();
```

**Output:**

```text
Hello
```

### Execution Steps

1. `outer()` is called.
2. The `inner` function is created.
3. `return inner` returns the function itself.
4. `result` stores the returned function.
5. `result()` executes the inner function.

**Remember:** The inner function executes only when we call `result()`.

## B. return inner()

It executes the inner function immediately and returns its result.

### Example

```javascript
function outer() {
    function inner() {
        return 10;
    }

    return inner();
}

const result = outer();

console.log(result);
```

**Output:**

```text
10
```

### Execution Steps

1. `outer()` is called.
2. The `inner` function is created.
3. `return inner()` immediately executes `inner()`.
4. `inner()` returns `10`.
5. `outer()` returns `10`.
6. `result` stores the value `10`.

### Comparison

| `return inner` | `return inner()` |
|---|---|
| Returns the function | Executes the function |
| Does not call it immediately | Calls it immediately |
| Returns a function reference | Returns the function's result |
| Can be called later | Already executed |

**Easy rule:**

- Without parentheses `()` → Return the function.
- With parentheses `()` → Execute the function.

---

# 4. Lexical Environment

### Definition

A lexical environment is the internal structure that keeps track of variables and functions available in a particular scope.

An inner function can access variables from its outer function because of lexical scoping.

### Example

```javascript
function outer() {
    let name = "Saniya";

    function inner() {
        console.log(name);
    }

    inner();
}

outer();
```

**Output:**

```text
Saniya
```

### Explanation

- `name` is declared inside `outer()`.
- `inner()` is declared inside `outer()`.
- `inner()` can access `name` from its outer lexical environment.

---

# 5. Closures

### Definition

A closure is a function bundled together with references to its surrounding lexical environment.

It allows a function to access variables from its outer scope even after the outer function has finished executing.

### Example 1: Basic Closure

```javascript
function outer() {
    let count = 10;

    function inner() {
        console.log(count);
    }

    return inner;
}

const result = outer();

result();
```

**Output:**

```text
10
```

### Execution Steps

1. `outer()` executes.
2. A variable `count = 10` is created.
3. `outer()` returns the `inner` function.
4. `result` stores the returned function.
5. `outer()` finishes execution.
6. `result()` executes `inner()`.
7. `inner()` can still access `count`.

### Why does this happen?

Because the returned inner function retains access to its lexical environment.

The outer function's execution context is removed from the call stack when it finishes, but the variables needed by the reachable closure remain accessible.

### Example 2: Counter Using Closure

```javascript
function counter() {
    let count = 0;

    function increment() {
        count++;
        return count;
    }

    return increment;
}

const c = counter();

console.log(c());
console.log(c());
console.log(c());
```

**Output:**

```text
1
2
3
```

### Explanation

- `counter()` executes once.
- It returns the `increment` function.
- The returned function remembers the `count` variable.
- Each call updates the same variable.
- The value does not reset to zero after every call.

---

# 6. Closures with Independent Variables

Each call to an outer function creates a separate lexical environment.

### Example

```javascript
function outer() {
    let value = 10;

    return function inner() {
        value = value * 2;
        return value;
    };
}

const a = outer();
const b = outer();

console.log(a());
console.log(a());
console.log(b());
```

**Output:**

```text
20
40
20
```

### Explanation

- `a = outer()` creates one lexical environment with `value = 10`.
- `b = outer()` creates another lexical environment with `value = 10`.
- `a` remembers its own value.
- `b` remembers its own value.
- Changes in `a` do not affect `b`.

**Important:** Two separate calls to `outer()` create two independent closures.

---

# 7. Function Factory Using Closures

A function factory is a function that creates and returns other functions.

### Example: Multiplier

```javascript
function createMultiplier(x) {
    return function multiply(y) {
        return x * y;
    };
}

const double = createMultiplier(2);
console.log(double(5));

const triple = createMultiplier(3);
console.log(triple(5));
```

**Output:**

```text
10
15
```

### Explanation

First call:

```javascript
const double = createMultiplier(2);
```

- `x = 2`.
- Returns the `multiply` function.
- `double` remembers `x = 2`.

```javascript
double(5);
```

Calculation: `2 * 5 = 10`.

Second call:

```javascript
const triple = createMultiplier(3);
```

- `x = 3`.
- Returns another function.
- `triple` remembers `x = 3`.

```javascript
triple(5);
```

Calculation: `3 * 5 = 15`.

---

# 8. Real-World Applications of Closures

### 1. Data Privacy

Closures allow us to keep variables private and expose only the functions needed to interact with them.

```javascript
function bankAccount() {
    let balance = 1000;

    return {
        deposit(amount) {
            balance += amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = bankAccount();

console.log(account.getBalance());
console.log(account.deposit(500));
```

**Output:**

```text
1000
1500
```

The `balance` variable cannot be accessed directly through `account.balance`.

### 2. Maintaining State

Closures can maintain state between function calls.

```javascript
function createCounter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter1 = createCounter();

console.log(counter1());
console.log(counter1());
```

**Output:**

```text
1
2
```

---

# 9. Important Interview Questions

### Q1. What is a callback function?

A callback is a function passed as an argument to another function and executed by that function.

### Q2. What is a Higher-Order Function?

A function that accepts another function as an argument or returns another function.

### Q3. What is a closure?

A closure is a function bundled with references to its surrounding lexical environment, allowing it to access outer variables even after the outer function finishes execution.

### Q4. Why do we use closures?

- Data privacy.
- Maintaining state.
- Function factories.
- Creating independent counters.

### Q5. What is the difference between `return inner` and `return inner()`?

`return inner` returns the function itself, whereas `return inner()` executes the function and returns its result.

### Q6. Do two closures created by separate outer function calls share variables?

No. Each call creates its own lexical environment, so the closures maintain independent variables.

---

# 10. Quick Revision

| Topic | Key idea |
|---|---|
| Callback | Passing a function as an argument |
| Higher-Order Function | Accepts or returns another function |
| Lexical Environment | Variables and functions available in a scope |
| Closure | Function retains access to its lexical environment |
| `return inner` | Returns the function |
| `return inner()` | Executes the function and returns its result |
| Independent Closures | Separate outer calls create separate environments |
| Function Factory | Function that returns another function |

---

# 11. Practice Questions

Try solving these without looking at the solutions.

### Question 1: Callback

What is the output?

```javascript
function subtract(a, b) {
    return a - b;
}

function calculate(a, b, callback) {
    return callback(a, b);
}

console.log(calculate(20, 8, subtract));
```

### Question 2: Higher-Order Function

Create a function that accepts another function and uses it to calculate the square of a number.

### Question 3: Closure

Predict the output:

```javascript
function outer() {
    let x = 5;

    return function inner() {
        x += 2;
        return x;
    };
}

const result = outer();

console.log(result());
console.log(result());
console.log(result());
```

### Question 4: Independent Closures

Predict the output:

```javascript
function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const a = counter();
const b = counter();

console.log(a());
console.log(a());
console.log(b());
```

### Question 5: Function Returning Another Function

Explain the difference between:

```javascript
return inner;
```

and

```javascript
return inner();
```

---

## Final Takeaway

- A callback allows us to pass a function to another function.
- A higher-order function accepts or returns another function.
- A closure allows an inner function to remember and access variables from its outer lexical environment.
- `return inner` returns a function; `return inner()` executes it immediately.