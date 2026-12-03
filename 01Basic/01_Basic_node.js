// 💡 Node.js — Complete Notes (Basic to Advanced + Interview-Level)

// =================================
// 🧩 1. What is Node.js?
// =================================

// Node.js is a JavaScript runtime built on Chrome's V8 engine.
// It allows us to run JavaScript OUTSIDE the browser (on the server).
// Created by Ryan Dahl in 2009.

// Key Points:
// ✅ Node.js is NOT a language, NOT a framework — it's a RUNTIME.
// ✅ Built on V8 engine (same engine Chrome uses).
// ✅ Single-threaded, event-driven, non-blocking I/O.
// ✅ Uses CommonJS (require) by default, also supports ES Modules (import).
// ✅ Great for APIs, real-time apps, streaming, CLI tools.

console.log("Hello from Node.js!");

// =================================
// ⚙️ 2. Installing & Running Node.js
// =================================

// Check version
// node -v
// npm -v

// Run a file
// node app.js

// REPL (Read-Eval-Print Loop) — interactive shell
// just type: node

// =================================
// 📦 3. Modules in Node.js
// =================================

// CommonJS (default in Node.js)

// math.js
// function add(a, b) { return a + b; }
// module.exports = { add };

// app.js
// const { add } = require("./math");
// console.log(add(2, 3));

// ES Modules (modern)
// Enable by: "type": "module" in package.json  OR  use .mjs extension

// import { add } from "./math.js";

// Types of modules:
// ✅ Core modules   → fs, path, http, os, crypto (built-in)
// ✅ Local modules  → our own files
// ✅ Third-party    → installed via npm (express, mongoose, etc.)

// =================================
// 🗂️ 4. Core Modules — fs (File System)
// =================================

const fs = require("fs");

// Read file (sync)
// const data = fs.readFileSync("test.txt", "utf-8");
// console.log(data);

// Read file (async — preferred)
// fs.readFile("test.txt", "utf-8", (err, data) => {
//   if (err) return console.log(err);
//   console.log(data);
// });

// Write file
// fs.writeFileSync("output.txt", "Hello Node");

// Append file
// fs.appendFileSync("output.txt", "\nNew line");

// Delete file
// fs.unlinkSync("output.txt");

// Check if file exists
// console.log(fs.existsSync("test.txt"));

// fs/promises → modern async/await based API
// const fsPromises = require("fs/promises");
// await fsPromises.readFile("test.txt", "utf-8");

// =================================
// 🛣️ 5. Core Modules — path & os
// =================================

const path = require("path");
const os = require("os");

// console.log(path.join("folder", "file.txt"));       // folder/file.txt
// console.log(path.extname("app.js"));                // .js
// console.log(path.basename("/user/docs/app.js"));    // app.js
// console.log(path.dirname("/user/docs/app.js"));     // /user/docs
// console.log(path.resolve("app.js"));                // absolute path
// console.log(path.parse("/user/docs/app.js"));       // object with details

// console.log(os.platform());    // win32 / linux / darwin
// console.log(os.cpus());        // CPU info
// console.log(os.freemem());     // free memory
// console.log(os.homedir());     // home directory

// =================================
// 🌐 6. Creating a Simple HTTP Server
// =================================

const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node Server!");
});

// server.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

// Request object → req.url, req.method, req.headers
// Response object → res.write(), res.end(), res.statusCode

// =================================
// 📦 7. npm & package.json
// =================================

// npm → Node Package Manager (comes with Node.js)

// npm init -y               → create package.json
// npm install express       → install package
// npm install -D nodemon    → dev dependency
// npm install -g nodemon    → global install
// npm uninstall express     → remove package
// npm update                → update packages
// npm run start             → run script from package.json

// package.json (example structure)
// {
//   "name": "my-app",
//   "version": "1.0.0",
//   "main": "index.js",
//   "type": "module",
//   "scripts": {
//     "start": "node index.js",
//     "dev": "nodemon index.js"
//   },
//   "dependencies": { "express": "^4.18.0" },
//   "devDependencies": { "nodemon": "^3.0.0" }
// }

// package-lock.json → locks exact versions (don't edit manually)
// node_modules/ → folder where packages are stored (never commit)

// =================================
// 🚀 8. Express.js — Basic Setup
// =================================

// Install: npm install express

const express = require("express");
const app = express();

// Middleware to parse JSON body
app.use(express.json());

// GET route
app.get("/", (req, res) => {
  res.send("Home Page");
});

// GET with params
app.get("/user/:id", (req, res) => {
  res.send(`User ID: ${req.params.id}`);
});

// GET with query
app.get("/search", (req, res) => {
  res.send(`Query: ${req.query.q}`);
});

// POST route
app.post("/user", (req, res) => {
  res.json({ message: "User created", data: req.body });
});

// app.listen(3000, () => console.log("Server on 3000"));

// =================================
// 🧠 9. Middleware in Express
// =================================

// Middleware = function that runs BETWEEN request and response.
// Signature: (req, res, next)

const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // must call next() to continue
};

// app.use(logger);  // global middleware

// Types:
// ✅ Application-level  → app.use()
// ✅ Router-level       → router.use()
// ✅ Error-handling     → (err, req, res, next) => {}
// ✅ Built-in           → express.json(), express.static()
// ✅ Third-party        → morgan, cors, helmet

// Error middleware (always 4 params)
// app.use((err, req, res, next) => {
//   res.status(500).json({ error: err.message });
// });

// =================================
// 🔗 10. Async / Await & Promises in Node
// =================================

// Node uses async I/O heavily. Promises + async/await are essential.

// async function getData() {
//   try {
//     const res = await fetch("https://api.example.com/data");
//     const data = await res.json();
//     console.log(data);
//   } catch (err) {
//     console.error(err);
//   }
// }

// Without async (callbacks)
// fs.readFile("file.txt", "utf-8", (err, data) => {
//   if (err) return console.log(err);
//   console.log(data);
// });

// =================================
// 🔄 11. Event Loop (Very Important!)
// =================================

// Node.js is single-threaded but handles concurrency via EVENT LOOP.

// Phases of Event Loop:
// 1. Timers            → setTimeout, setInterval
// 2. Pending callbacks → I/O errors
// 3. Idle / Prepare
// 4. Poll              → incoming requests, I/O callbacks
// 5. Check             → setImmediate
// 6. Close callbacks   → socket.on('close')

// Microtasks (run before next phase):
// ✅ process.nextTick()  → highest priority
// ✅ Promises (.then)

// Example:
// console.log("1");
// setTimeout(() => console.log("2"), 0);
// Promise.resolve().then(() => console.log("3"));
// process.nextTick(() => console.log("4"));
// console.log("5");
// Output: 1, 5, 4, 3, 2

// =================================
// 📡 12. Events Module (EventEmitter)
// =================================

const EventEmitter = require("events");
const emitter = new EventEmitter();

// emitter.on("greet", (name) => {
//   console.log(`Hello, ${name}!`);
// });

// emitter.emit("greet", "Rahul");

// Common methods:
// on()      → listen to event
// emit()    → trigger event
// once()    → listen only once
// off()     → remove listener
// removeAllListeners() → remove all

// =================================
// 🌊 13. Streams & Buffers
// =================================

// Streams → process data piece-by-piece (memory efficient)
// Types: Readable, Writable, Duplex, Transform

const readStream = fs.createReadStream("bigfile.txt", "utf-8");
const writeStream = fs.createWriteStream("copy.txt");

// readStream.on("data", chunk => writeStream.write(chunk));
// readStream.on("end", () => writeStream.end());

// Buffer → raw binary data (used with streams, files, network)
// const buf = Buffer.from("Hello");
// console.log(buf);            // <Buffer 48 65 6c 6c 6f>
// console.log(buf.toString()); // Hello

// =================================
// 🔐 14. Environment Variables & dotenv
// =================================

// npm install dotenv
// require("dotenv").config();

// .env file
// PORT=3000
// DB_URL=mongodb://localhost:27017/mydb
// SECRET_KEY=mysecret

// console.log(process.env.PORT);

// Never commit .env file → add to .gitignore

// =================================
// 🗄️ 15. Connecting to Database (MongoDB example)
// =================================

// npm install mongoose

// const mongoose = require("mongoose");

// mongoose.connect(process.env.DB_URL)
//   .then(() => console.log("DB Connected"))
//   .catch(err => console.log(err));

// Schema & Model
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: { type: String, required: true, unique: true },
//   age: Number
// });

// const User = mongoose.model("User", userSchema);

// CRUD
// await User.create({ name: "Rahul", email: "r@x.com" });
// await User.find();
// await User.findById(id);
// await User.findByIdAndUpdate(id, { age: 25 });
// await User.findByIdAndDelete(id);

// =================================
// 🧾 16. JWT Authentication (Basic Flow)
// =================================

// npm install jsonwebtoken bcryptjs

// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");

// Hash password
// const hashed = await bcrypt.hash("password123", 10);

// Compare password
// const isMatch = await bcrypt.compare("password123", hashed);

// Create token
// const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "7d" });

// Verify token (middleware)
// const decoded = jwt.verify(token, process.env.SECRET_KEY);

// =================================
// 🛡️ 17. Error Handling
// =================================

// 1. try/catch with async
// try {
//   const data = await someAsyncFn();
// } catch (err) {
//   console.error(err.message);
// }

// 2. Express error middleware (last middleware)
// app.use((err, req, res, next) => {
//   res.status(err.status || 500).json({ message: err.message });
// });

// 3. Async wrapper (avoid try/catch everywhere)
// const asyncHandler = (fn) => (req, res, next) =>
//   Promise.resolve(fn(req, res, next)).catch(next);

// 4. Custom Error class
// class AppError extends Error {
//   constructor(message, statusCode) {
//     super(message);
//     this.statusCode = statusCode;
//   }
// }

// 5. Uncaught exceptions
// process.on("uncaughtException", (err) => {
//   console.log("UNCAUGHT:", err);
//   process.exit(1);
// });

// =================================
// 🔁 18. Node.js Folder Structure (Best Practice)
// =================================

// project/
// ├── src/
// │   ├── config/         → db.js, env.js
// │   ├── controllers/    → business logic
// │   ├── models/         → mongoose schemas
// │   ├── routes/         → express routers
// │   ├── middlewares/    → auth, error, logger
// │   ├── utils/          → helpers
// │   ├── services/       → external APIs, reusable logic
// │   └── app.js          → express app
// ├── server.js           → starts the server
// ├── .env
// ├── .gitignore
// ├── package.json
// └── README.md

// =================================
// 🧠 19. Notes for Revision
// =================================
//
// ✅ Node.js = JS runtime on V8 engine (server-side JS).
// ✅ Single-threaded + non-blocking I/O = high concurrency.
// ✅ Event Loop handles async operations (timers, I/O, promises).
// ✅ Modules: core (fs, path, http), local, third-party (npm).
// ✅ `require()` → CommonJS, `import` → ESM.
// ✅ `fs.readFile` (async) > `fs.readFileSync` (blocks).
// ✅ Express = minimal web framework for Node.
// ✅ Middleware runs between request & response → must call next().
// ✅ Use `express.json()` to parse JSON body.
// ✅ Environment variables in .env, load via dotenv.
// ✅ Mongoose = MongoDB ODM (schemas + models).
// ✅ JWT for authentication, bcrypt for password hashing.
// ✅ Use async/await with try/catch OR asyncHandler wrapper.
// ✅ Never commit node_modules/ and .env to git.
// ✅ Streams = process large data without loading into memory.
// ✅ process.nextTick() > Promises > setTimeout (execution order).
//
// 🧩 Real-world use cases:
// - REST APIs (Express + MongoDB/PostgreSQL)
// - Real-time apps (chat, notifications) with Socket.io
// - CLI tools (create-react-app, eslint)
// - Microservices & backend systems
// - Proxy servers, scraping tools, automation scripts
// - Streaming services (video/audio processing)
