# Node.js – CommonJS Modules (Import & Export)

## 1. What are Modules?

Node.js mein hum apne code ko multiple files mein divide kar sakte hain.

Ek JavaScript file se doosri JavaScript file mein data ya functions share karne ke liye hum **CommonJS Modules** ka use karte hain.

CommonJS mein:
- `module.exports` ka use data export karne ke liye hota hai.
- `require()` ka use doosri file se data import karne ke liye hota hai.

## 2. Create Two JavaScript Files

Hum do files create karenge:

```text
node-project/
│
├── index.js
└── second.js
```

## 3. Write Code in second.js (Export)

```javascript
const punj = {
    name: "Punj",
    favNum: 3,
    developer: true
};

module.exports = punj;
```

**Explanation:**
- `punj` ek object hai.
- Is object mein three properties hain:
  - name
  - favNum
  - developer
- `module.exports = punj` se hum object ko doosri file ke liye export kar rahe hain.

## 4. Write Code in index.js (Import)

```javascript
const punj = require("./second.js");

console.log("Hello World", punj);
```

**Explanation:**
- `require("./second.js")` second.js file ko import karta hai.
- `./` ka meaning hai current directory.
- Imported object ko `punj` variable mein store kiya gaya hai.
- `console.log()` object ko print karega.

## 5. Run the Code

Terminal mein run karein:

```bash
node index.js
```

### Expected Output

```text
Hello World {
  name: 'Punj',
  favNum: 3,
  developer: true
}
```

## 6. Important CommonJS Keywords

| Keyword | Purpose |
|---|---|
| `require()` | Import modules |
| `module.exports` | Export data |
| `./` | Current directory |
| `../` | Parent directory |

## 7. Important Points to Remember

1. CommonJS is a module system used in Node.js.
2. `require()` is used to import modules.
3. `module.exports` is used to export modules.
4. We can export objects, functions, arrays and other values.
5. The `.js` extension can be included in the require path.

## 8. Short Revision

**second.js → Export**

```javascript
const punj = {
    name: "Punj",
    favNum: 3,
    developer: true
};

module.exports = punj;
```

**index.js → Import**

```javascript
const punj = require("./second.js");

console.log("Hello World", punj);
```

**Remember:**

Export = `module.exports`

Import = `require()`

This is called the **CommonJS Module System** in Node.js.
