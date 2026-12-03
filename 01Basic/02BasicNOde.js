# Node.js Setup & Installation – Complete Guide

## 1. Download and Install Node.js
Official website:
https://nodejs.org/en/download

Download the LTS version and install it.

## 2. Check Node.js and npm Version

```bash
node -v
npm -v
```

## 3. Create a New Project Folder

```bash
mkdir node-project
cd node-project
```

## 4. Create a New JavaScript File

Create a file named:

```text
index.js
```

Write JavaScript code inside it:

```javascript
console.log("Hello Node.js!");
```

## 5. Initialize npm

```bash
npm init
```

It will ask some questions:

- package name
- version
- description
- entry point
- test command
- git repository
- keywords
- author
- license

After completing the questions, a new file will be created:

```text
package.json
```

**Shortcut:** To initialize without questions:

```bash
npm init -y
```

## 6. Install Express.js

```bash
npm install express
```

This will:
- Create a `node_modules` folder.
- Update `package.json`.
- Create/update `package-lock.json`.

## 7. Install Nodemon

Nodemon automatically restarts the server when you make changes to your code.

### Install as a development dependency (Recommended)

```bash
npm install --save-dev nodemon
```

Alternative:

```bash
npm install nodemon
```

## 8. Run JavaScript Using Node

```bash
node index.js
```

## 9. Run Project Using Nodemon

```bash
npx nodemon index.js
```

Or add a script inside `package.json`:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

Now run:

```bash
npm run dev
```

## 10. Uninstall Packages

Uninstall Express:

```bash
npm uninstall express
```

Uninstall Nodemon:

```bash
npm uninstall nodemon
```

## 11. Important npm Commands

```bash
npm init -y
npm install
npm install express
npm install --save-dev nodemon
npm uninstall express
npm list
npm list --depth=0
npm run dev
```

## 12. Final Project Structure

```text
node-project/
│
├── node_modules/
├── index.js
├── package.json
└── package-lock.json
```
