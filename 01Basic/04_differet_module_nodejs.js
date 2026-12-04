
## 1. Module Wrapper Function

Node.js internally har CommonJS module ke code ko ek wrapper function ke andar execute karta hai.

Node.js documentation ke according, module wrapper function ka structure:

```
(function(exports, require, module, __filename, __dirname) {
    // Module code goes here
});
```

### Wrapper Function ke 5 Parameters

| Parameter    | Purpose                       |
| ------------ | ----------------------------- |
| `exports`    | Export objects and values     |
| `require`    | Import other modules          |
| `module`     | Current module information    |
| `__filename` | Current file ka complete path |
| `__dirname`  | Current directory ka path     |

**Important:** Node.js automatically is wrapper ko provide karta hai. Humein ise manually likhne ki zarurat nahi hoti.

## 2. Node.js Documentation

Node.js mein bahut saare built-in modules available hain. In modules ko use karne ke liye separately install karne ki zarurat nahi hoti.

Official documentation:

[https://nodejs.org/api/](https://nodejs.org/api/)

Yahan different modules aur unke functions ki details milengi.

## 3. OS Module

OS module operating system se related information provide karta hai.

### Step 1: Create a New File

VS Code mein ek new JavaScript file create karo:

```
osmodule.js
```

### Step 2: Import OS Module

```
const os = require('node:os');
```

### Step 3: Use OS Module Functions

```
const os = require('node:os');

// Network Interfaces
console.log(os.networkInterfaces());

// Temporary Directory
console.log(os.tmpdir());

// Operating System Type
console.log(os.type());

// System Uptime
console.log(os.uptime());

// Operating System Platform
console.log(os.platform());

// CPU Architecture
console.log(os.arch());

// Hostname
console.log(os.hostname());

// Total System Memory
console.log(os.totalmem());

// Free System Memory
console.log(os.freemem());

// CPU Information
console.log(os.cpus());
```

### Step 4: Run the File

```
node osmodule.js
```

### Important OS Functions

| Function                 | Purpose                       |
| ------------------------ | ----------------------------- |
| `os.networkInterfaces()` | Network interface information |
| `os.tmpdir()`            | Temporary directory path      |
| `os.type()`              | Operating system name         |
| `os.uptime()`            | System uptime in seconds      |
| `os.platform()`          | Operating system platform     |
| `os.arch()`              | CPU architecture              |
| `os.hostname()`          | System hostname               |
| `os.totalmem()`          | Total system memory           |
| `os.freemem()`           | Available system memory       |
| `os.cpus()`              | CPU information               |

Note: `os.uptime()` seconds mein value return karta hai.

## 4. Explore Other Built-in Modules

Node.js mein OS ke alawa bhi bahut saare useful built-in modules hain.

### A. Path Module

File aur directory paths ke saath work karne ke liye.

```
const path = require('node:path');

console.log(path.basename(__filename));
console.log(path.dirname(__filename));
console.log(path.extname(__filename));
console.log(path.join(__dirname, 'files', 'index.js'));
console.log(path.resolve('index.js'));
```

### B. Net Module

TCP networking aur network servers/clients banane ke liye.

```
const net = require('node:net');

console.log(typeof net.createServer);
console.log(typeof net.createConnection);
```

### C. Process Module

Current Node.js process ke baare mein information aur control provide karta hai.

```
console.log(process.version);
console.log(process.platform);
console.log(process.arch);
console.log(process.pid);
console.log(process.cwd());
console.log(process.argv);
console.log(process.env);
```

Note: `process` Node.js ka global object hai. Ise import karne ki zarurat nahi hoti.

### D. File System (FS) Module

Files aur directories ko read, write, create aur delete karne ke liye.

```
const fs = require('node:fs');

console.log(fs.readdirSync('.'));
console.log(fs.existsSync('index.js'));
```

### E. HTTP Module

HTTP server create karne ke liye.

```
const http = require('node:http');

const server = http.createServer((req, res) => {
    res.end('Hello Node.js!');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

## 5. Important Built-in Modules – Quick Revision

| Module               | Purpose                      |
| -------------------- | ---------------------------- |
| `node:os`            | Operating system information |
| `node:path`          | File and directory paths     |
| `node:net`           | TCP networking               |
| `node:fs`            | File system operations       |
| `node:http`          | HTTP server and client       |
| `node:https`         | HTTPS communication          |
| `node:crypto`        | Cryptographic operations     |
| `node:events`        | Event handling               |
| `node:url`           | URL parsing and handling     |
| `node:util`          | Utility functions            |
| `node:stream`        | Streaming data               |
| `node:child_process` | Child processes              |

## 6. Important Points to Remember

1. Node.js provides many built-in modules.
2. Built-in modules do not require npm installation.
3. `require('node:os')` imports the OS module.
4. `node:` prefix explicitly identifies a Node.js built-in module.
5. Every CommonJS module gets a module wrapper function.
6. `process` is a global object, so it can be used directly.
7. We can explore all built-in modules through official Node.js documentation.

## 7. Official Documentation

Node.js API Documentation:

[https://nodejs.org/api/](https://nodejs.org/api/)

Useful documentation pages:

- OS: [https://nodejs.org/api/os.html](https://nodejs.org/api/os.html)
- Path: [https://nodejs.org/api/path.html](https://nodejs.org/api/path.html)
- Net: [https://nodejs.org/api/net.html](https://nodejs.org/api/net.html)
- Process: [https://nodejs.org/api/process.html](https://nodejs.org/api/process.html)
- FS: [https://nodejs.org/api/fs.html](https://nodejs.org/api/fs.html)
- HTTP: [https://nodejs.org/api/http.html](https://nodejs.org/api/http.html)

**Remember:** Explore different built-in modules and their functions. This will help you understand Node.js backend development better.

**Small learning tip:** OS, Path, FS aur Process modules ko pehle achhe se practice karo. Ye backend development mein kaafi useful hain.
