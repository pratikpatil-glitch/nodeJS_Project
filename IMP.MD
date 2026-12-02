package.json
package-lock.json
tsconfig.json
nodemodules
file module (async, sync) give 5 importaant methods and purpose each.
http module
diff http vs https which algorithms used
os module , purpose in project, give 10 importat methods
path module , purpose in project , give 10 important methods

assert module purpose when used , give important methods
buffer used , puspose, algorithm and methods
crypto module
events
process
streams
URL module


# Node.js Important Concepts – Part 1

## 1. package.json

### What is package.json?

`package.json` is a file that stores information about our Node.js project.

Think of it like an **identity card of our project**.

It tells us:
- What is the project name?
- Which version is the project?
- Which packages does the project need?
- Which commands can we run?

### Example

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "My first Node.js project",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "tsx watch index.ts"
  },
  "dependencies": {
    "express": "^5.0.0"
  }
}
```

### Important Properties

| Property | Simple Explanation |
|---|---|
| name | Name of the project. |
| version | Current version of the project. |
| description | Short information about the project. |
| main | Main entry point of the project. |
| scripts | Commands that we can run. |
| dependencies | Packages required to run the project. |
| devDependencies | Packages required during development. |

**When do we use it?**

Whenever we create a Node.js project, we use `package.json` to manage project information, packages and scripts.

---

## 2. package-lock.json

### What is package-lock.json?

`package-lock.json` stores the exact versions of packages installed in our project.

Think of it like a **shopping bill** that remembers exactly which items and versions we purchased.

### Example

Suppose we install Express:

```bash
npm install express
```

Two files are important:

- `package.json`: Stores the dependency requirement.
- `package-lock.json`: Stores the exact installed version and dependency details.

### Why do we need it?

1. Helps developers install the same package versions.
2. Makes installations more consistent.
3. Stores information about package dependencies.
4. Helps avoid unexpected version changes.

**Important:** We normally do not edit `package-lock.json` manually. NPM manages it automatically.

---

## 3. tsconfig.json

### What is tsconfig.json?

`tsconfig.json` is a configuration file for TypeScript.

Think of it like a **rulebook for TypeScript**.

It tells TypeScript how to check and convert our TypeScript code into JavaScript.

### Example

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

### Important Properties

| Property | Simple Explanation |
|---|---|
| target | Decides which JavaScript version to generate. |
| module | Decides which module system to use. |
| moduleResolution | Decides how TypeScript finds imported modules. |
| rootDir | Main folder containing TypeScript files. |
| outDir | Folder where compiled JavaScript files are stored. |
| strict | Enables strict TypeScript checking. |
| esModuleInterop | Makes importing some CommonJS packages easier. |
| skipLibCheck | Skips type checking of declaration files. |
| include | Decides which files TypeScript should process. |
| exclude | Decides which files TypeScript should ignore. |

**When do we use it?**

Whenever we work with TypeScript, we use `tsconfig.json` to control TypeScript compilation and checking rules.

---

## 4. node_modules

### What is node_modules?

`node_modules` is a folder that contains all installed packages and their dependencies.

Think of it like a **toolbox**.

Whenever we need a tool, we take it from the toolbox.

### Example

```bash
npm install express
npm install mongoose
```

After installation:

```text
my-project/
│
├── node_modules/
│   ├── express/
│   ├── mongoose/
│   └── other packages/
│
├── package.json
├── package-lock.json
└── index.ts
```

### Important Points

1. It stores installed third-party packages.
2. Node.js uses it to find installed packages.
3. It can become very large.
4. We generally do not upload it to GitHub.
5. Other developers can recreate it using:

```bash
npm install
```

**When do we use it?**

Whenever we install a package using NPM, its files are generally stored inside `node_modules`.

---

# 5. File System (fs) Module

### What is the fs module?

The `fs` module stands for File System.

It helps Node.js work with files and folders.

Think of it like a person who can create, read, update and delete files on a computer.

### Purpose in a Project

Suppose we are creating a student management application.

We can use the fs module to:

- Read student information from a file.
- Save student information.
- Update file contents.
- Delete unwanted files.
- Create folders.

### Import

```typescript
import * as fs from "node:fs";
```

### Important Concepts

There are two common ways to perform file operations:

**1. Synchronous (Sync)**

- Works one task at a time.
- Waits until the current task finishes.
- Blocks the main JavaScript thread.

**2. Asynchronous (Async)**

- Starts a task and allows other work to continue.
- Does not block the main JavaScript thread while waiting for the operation.
- Usually better for server applications.

### Example: Synchronous

```typescript
import * as fs from "node:fs";

console.log("Start");

const data = fs.readFileSync("data.txt", "utf-8");

console.log(data);

console.log("End");
```

Output:

```text
Start
File data
End
```

The program waits until the file is read.

### Example: Asynchronous

```typescript
import * as fs from "node:fs";

console.log("Start");

fs.readFile("data.txt", "utf-8", (err, data) => {
    if (err) throw err;

    console.log(data);
});

console.log("End");
```

Possible output:

```text
Start
End
File data
```

The program does not wait for the file reading operation to finish before printing `End`.

### Important fs Methods

| No. | Method | Type | Simple Explanation |
|---|---|---|---|
| 1 | `readFile()` | Async | Reads a file without blocking. |
| 2 | `readFileSync()` | Sync | Reads a file and waits until it finishes. |
| 3 | `writeFile()` | Async | Creates a file or replaces its content. |
| 4 | `appendFile()` | Async | Adds new content at the end of a file. |
| 5 | `unlink()` | Async | Deletes a file. |

### Other Useful Methods

| Method | Type | Purpose |
|---|---|---|
| `writeFileSync()` | Sync | Writes data into a file. |
| `appendFileSync()` | Sync | Adds data to a file. |
| `unlinkSync()` | Sync | Deletes a file. |
| `mkdir()` | Async | Creates a folder. |
| `readdir()` | Async | Reads the contents of a folder. |

**Important:** The fs module also provides Promise-based methods through `node:fs/promises`, which are useful with `async/await`.

---

# 6. HTTP Module

### What is the HTTP module?

HTTP stands for Hypertext Transfer Protocol.

It helps a client and server communicate with each other.

Think of it like ordering food in a restaurant.

1. Customer requests food.
2. Waiter takes the request.
3. Kitchen prepares food.
4. Waiter gives food to the customer.

In the same way:

1. Browser sends a request.
2. Node.js server receives it.
3. Server processes the request.
4. Server sends a response.

### Purpose in a Project

We use the HTTP module to:

- Create a web server.
- Receive client requests.
- Send responses.
- Create APIs.
- Handle HTTP methods like GET, POST, PUT and DELETE.

### Example

```typescript
import * as http from "node:http";

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Hello from Node.js Server");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Output:

```text
Server running on port 3000
```

When we visit `http://localhost:3000`:

```text
Hello from Node.js Server
```

### Important HTTP Methods

| Method | Simple Explanation |
|---|---|
| `http.createServer()` | Creates an HTTP server. |
| `server.listen()` | Starts listening for requests. |
| `server.close()` | Stops the server. |
| `req.method` | Gets the request method. |
| `req.url` | Gets the requested URL. |
| `res.writeHead()` | Sends the response status and headers. |
| `res.write()` | Sends response data. |
| `res.end()` | Finishes the response. |

---

# 7. HTTP vs HTTPS

### What is HTTP?

HTTP sends data between a client and server without TLS encryption.

### What is HTTPS?

HTTPS is the secure version of HTTP.

It uses TLS (Transport Layer Security) to protect communication between the client and server.

Think of it like this:

- HTTP: Sending a postcard. Other people may read it.
- HTTPS: Sending a locked box. Other people cannot easily read its contents.

### Difference Between HTTP and HTTPS

| No. | HTTP | HTTPS |
|---|---|---|
| 1 | Hypertext Transfer Protocol. | Hypertext Transfer Protocol Secure. |
| 2 | Does not use TLS encryption. | Uses TLS encryption. |
| 3 | Data is not protected by TLS. | Data is protected by TLS. |
| 4 | Usually uses port 80. | Usually uses port 443. |
| 5 | Less secure. | More secure. |
| 6 | Does not require a TLS certificate. | Requires a valid TLS certificate for normal trusted HTTPS websites. |
| 7 | Used for non-sensitive communication. | Used for login, payments and sensitive communication. |

### Which Algorithms Does HTTPS Use?

HTTPS uses TLS, which combines different cryptographic algorithms.

| Algorithm | Purpose | Simple Explanation |
|---|---|---|
| RSA | Key exchange in older TLS configurations and digital signatures. | Uses public and private keys. |
| ECDHE | Key exchange. | Helps both sides create a shared secret securely. |
| AES | Symmetric encryption. | Locks and unlocks data using a shared secret key. |
| ChaCha20 | Symmetric encryption. | Another way to encrypt data. |
| SHA-256 | Hashing. | Creates a fixed-size fingerprint of data. |
| ECDSA | Digital signatures. | Helps verify who signed the information. |

### How HTTPS Works (Simple Steps)

1. Browser connects to the server.
2. Server sends its TLS certificate.
3. Browser checks whether the certificate is trusted.
4. Both sides establish shared encryption keys using a secure key exchange.
5. They use symmetric encryption to protect communication.
6. Browser and server communicate securely.

**Important:** Modern TLS generally uses ECDHE for key exchange and AES-GCM or ChaCha20-Poly1305 for data encryption. RSA is not used for key exchange in TLS 1.3.



# Node.js Important Concepts – Part 2

## 8. OS Module

### What is the OS module?

OS stands for Operating System.

The OS module provides information about the computer on which Node.js is running.

Think of it like asking your computer:

- What is your name?
- How much memory do you have?
- Which operating system are you using?
- How many CPU cores do you have?

### Import

```typescript
import * as os from "node:os";
```

### Purpose in a Project

We use the OS module to:

1. Check the operating system.
2. Get CPU information.
3. Check available memory.
4. Get computer architecture.
5. Get system uptime.
6. Get the home directory.
7. Create system monitoring tools.
8. Understand the server environment.

### 10 Important OS Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `os.platform()` | Returns the operating system platform. |
| 2 | `os.arch()` | Returns CPU architecture. |
| 3 | `os.freemem()` | Returns available free memory in bytes. |
| 4 | `os.totalmem()` | Returns total system memory in bytes. |
| 5 | `os.cpus()` | Returns information about CPU cores. |
| 6 | `os.hostname()` | Returns the computer's name. |
| 7 | `os.homedir()` | Returns the user's home directory. |
| 8 | `os.tmpdir()` | Returns the temporary files directory. |
| 9 | `os.uptime()` | Returns how long the system has been running in seconds. |
| 10 | `os.userInfo()` | Returns information about the current user. |

### Example

```typescript
import * as os from "node:os";

console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("Free Memory:", os.freemem());
console.log("Total Memory:", os.totalmem());
console.log("CPU Cores:", os.cpus().length);
console.log("Hostname:", os.hostname());
console.log("Home Directory:", os.homedir());
console.log("Temporary Directory:", os.tmpdir());
console.log("System Uptime:", os.uptime());
console.log("User Info:", os.userInfo());
```

Possible Output:

```text
Platform: win32
Architecture: x64
Free Memory: 4000000000
Total Memory: 16000000000
CPU Cores: 8
Hostname: MyComputer
Home Directory: C:\Users\User
Temporary Directory: C:\Users\User\AppData\Local\Temp
System Uptime: 50000
User Info: { ... }
```

**Note:** Output values depend on your computer.

---

## 9. Path Module

### What is the Path module?

The Path module helps us work with file and folder paths.

Think of it like Google Maps for files.

It helps us find:
- Where a file is located.
- What its file name is.
- Which folder contains it.
- What its file extension is.

### Import

```typescript
import * as path from "node:path";
```

### Purpose in a Project

Suppose we have a project:

```text
my-project/
│
├── src/
│   ├── index.ts
│   └── student.ts
│
├── uploads/
│   └── photo.png
│
└── package.json
```

The Path module helps us:

1. Create file paths.
2. Find file names.
3. Find file extensions.
4. Get parent folders.
5. Join folder and file names.
6. Build paths that work on different operating systems.

### 10 Important Path Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `path.basename()` | Returns the file name from a path. |
| 2 | `path.dirname()` | Returns the folder name from a path. |
| 3 | `path.extname()` | Returns the file extension. |
| 4 | `path.join()` | Joins multiple path parts together. |
| 5 | `path.resolve()` | Creates an absolute path. |
| 6 | `path.parse()` | Breaks a path into different parts. |
| 7 | `path.format()` | Creates a path from path parts. |
| 8 | `path.isAbsolute()` | Checks whether a path is absolute. |
| 9 | `path.normalize()` | Cleans and normalizes a path. |
| 10 | `path.relative()` | Finds the relative path between two locations. |

### Example

```typescript
import * as path from "node:path";

const filePath = "C:/Users/Student/project/index.ts";

console.log("Base Name:", path.basename(filePath));

console.log("Directory:", path.dirname(filePath));

console.log("Extension:", path.extname(filePath));

console.log("Join:", path.join("folder", "file.txt"));

console.log("Resolve:", path.resolve("index.ts"));

console.log("Parse:", path.parse(filePath));

console.log("Format:", path.format({
    name: "student",
    ext: ".ts"
}));

console.log("Is Absolute:", path.isAbsolute(filePath));

console.log("Normalize:", path.normalize("folder//test/../file.txt"));

console.log("Relative:", path.relative("folder", "folder/images"));
```

Possible Output (Windows):

```text
Base Name: index.ts
Directory: C:/Users/Student/project
Extension: .ts
Join: folder\file.txt
Resolve: C:\project\index.ts
Parse: {
  root: 'C:/',
  dir: 'C:/Users/Student/project',
  base: 'index.ts',
  ext: '.ts',
  name: 'index'
}
Format: student.ts
Is Absolute: true
Normalize: folder\file.txt
Relative: images
```

**Important:** Actual absolute paths and separators depend on your operating system and current working directory.

### Real Project Example

Suppose a user uploads a profile picture.

We want to save it inside the uploads folder.

```typescript
import * as path from "node:path";

const uploadPath = path.join(
    process.cwd(),
    "uploads",
    "profile.png"
);

console.log(uploadPath);
```

Here, `process.cwd()` returns the current working directory.

The Path module safely builds the file path.

---

## 10. Assert Module

### What is the Assert module?

The Assert module is used to check whether something is correct or not.

Think of it like a teacher checking your answers in an exam.

If your answer is correct, the test passes.

If your answer is wrong, the test fails.

### Purpose in a Project

We use Assert to:

1. Test our code.
2. Check expected results.
3. Find mistakes.
4. Verify conditions.
5. Write automated tests.

### When do we use it?

Suppose we create a function that adds two numbers.

We expect:

```text
2 + 3 = 5
```

We can use Assert to check whether the function gives the correct answer.

### Import

```typescript
import * as assert from "node:assert";
```

### Important Assert Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `assert.ok()` | Checks whether a value is truthy. |
| 2 | `assert.equal()` | Checks whether two values are loosely equal. |
| 3 | `assert.strictEqual()` | Checks whether two values are strictly equal. |
| 4 | `assert.deepEqual()` | Checks whether objects or arrays have matching contents. |
| 5 | `assert.deepStrictEqual()` | Strictly checks object or array contents. |
| 6 | `assert.notEqual()` | Checks whether two values are not loosely equal. |
| 7 | `assert.notStrictEqual()` | Checks whether two values are not strictly equal. |
| 8 | `assert.throws()` | Checks whether a function throws an error. |
| 9 | `assert.doesNotThrow()` | Checks whether a function does not throw an error. |
| 10 | `assert.fail()` | Manually makes a test fail. |

### Example

```typescript
import * as assert from "node:assert";

function add(a: number, b: number) {
    return a + b;
}

assert.strictEqual(add(2, 3), 5);

console.log("Test Passed");
```

Output:

```text
Test Passed
```

Another example:

```typescript
assert.strictEqual(10, 20);
```

Output:

```text
AssertionError
```

**Important:** Assert is especially useful for testing and debugging. It is not a replacement for normal user input validation in production applications.

---

## 11. Buffer

### What is Buffer?

A Buffer is used to store and work with binary data.

Binary data means data stored in the form of bytes.

Think of it like a box that stores small pieces of computer data.

For example:
- Images.
- Videos.
- Audio.
- PDF files.
- Network data.

### Why do we need Buffer?

Computers store files and data as bytes.

When Node.js receives binary data, it often uses Buffer to handle that data.

### Purpose in a Project

1. Reading images.
2. Uploading files.
3. Downloading files.
4. Handling network data.
5. Working with audio and video.
6. Converting text into bytes.
7. Processing binary data.

### Import

Buffer is globally available in Node.js, so we generally do not need to import it.

### Important Buffer Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `Buffer.from()` | Creates a Buffer from existing data. |
| 2 | `Buffer.alloc()` | Creates a new Buffer filled with zeros by default. |
| 3 | `Buffer.allocUnsafe()` | Creates a Buffer without initializing its memory. |
| 4 | `Buffer.byteLength()` | Finds how many bytes a value uses. |
| 5 | `Buffer.isBuffer()` | Checks whether a value is a Buffer. |
| 6 | `buffer.toString()` | Converts Buffer data into a string. |
| 7 | `buffer.toJSON()` | Converts Buffer data into JSON format. |
| 8 | `buffer.copy()` | Copies data into another Buffer. |
| 9 | `buffer.slice()` | Creates a view of a portion of a Buffer. |
| 10 | `buffer.equals()` | Checks whether two Buffers contain the same bytes. |

### Example

```typescript
const data = Buffer.from("Hello");

console.log(data);

console.log(data.toString());

console.log(data.length);

console.log(Buffer.isBuffer(data));

console.log(Buffer.byteLength("Hello"));
```

Output:

```text
<Buffer 48 65 6c 6c 6f>
Hello
5
true
5
```

### Which Algorithm Does Buffer Use?

**Important:** Buffer itself does not use an encryption algorithm.

It stores and handles bytes.

It can use different encodings when converting between text and bytes.

| Encoding | Purpose |
|---|---|
| UTF-8 | Converts text into bytes. |
| UTF-16LE | Represents text using UTF-16 little-endian encoding. |
| ASCII | Represents basic English characters. |
| Base64 | Represents binary data using printable characters. |
| Hex | Represents bytes using hexadecimal characters. |

### Example: Different Encodings

```typescript
const data = Buffer.from("Hello", "utf-8");

console.log(data.toString("hex"));

console.log(data.toString("base64"));
```

Output:

```text
48656c6c6f
SGVsbG8=
```

**Remember:**

- Buffer = Stores binary data.
- Encoding = Converts data between bytes and text representations.
- Crypto = Protects data using cryptographic algorithms.

# Node.js Important Concepts – Part 3

## 12. Crypto Module

### What is the Crypto module?

The Crypto module helps us protect data using cryptography.

Think of it like a secret lock that protects your information.

For example:
- Protecting passwords.
- Creating secure tokens.
- Generating random numbers.
- Encrypting sensitive data.
- Verifying data.

### Purpose in a Project

Suppose a user creates an account with a password.

We should not store the original password directly in our database.

Instead, we can use a password hashing algorithm like Argon2 or bcrypt.

### Import

```typescript
import * as crypto from "node:crypto";
```

### Important Crypto Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `crypto.createHash()` | Creates a hash of data. |
| 2 | `crypto.createHmac()` | Creates a hash using a secret key. |
| 3 | `crypto.randomBytes()` | Generates secure random bytes. |
| 4 | `crypto.randomUUID()` | Generates a unique random UUID. |
| 5 | `crypto.createCipheriv()` | Creates an encryption tool. |
| 6 | `crypto.createDecipheriv()` | Creates a decryption tool. |
| 7 | `crypto.generateKeyPairSync()` | Generates a public and private key pair. |
| 8 | `crypto.createSign()` | Creates a digital signature. |
| 9 | `crypto.createVerify()` | Verifies a digital signature. |
| 10 | `crypto.scrypt()` | Derives a key from a password using scrypt. |

### Important Algorithms

| Algorithm | Purpose | Simple Explanation |
|---|---|---|
| SHA-256 | Hashing | Creates a fixed-size data fingerprint. |
| SHA-512 | Hashing | Creates a longer hash fingerprint. |
| AES | Encryption | Protects data using a secret key. |
| RSA | Asymmetric cryptography | Uses public and private keys. |
| ECC | Asymmetric cryptography | Uses elliptic curves for public-key cryptography. |
| HMAC | Message authentication | Checks data integrity using a secret key. |
| Scrypt | Password-based key derivation | Makes password guessing more expensive. |

**Important:** SHA-256 is a hashing algorithm, not an encryption algorithm. For storing passwords, prefer Argon2id, scrypt or bcrypt rather than ordinary SHA-256.

### Example: Hashing

```typescript
import * as crypto from "node:crypto";

const password = "hello123";

const hash = crypto
    .createHash("sha256")
    .update(password)
    .digest("hex");

console.log(hash);
```

Output:

```text
A long hexadecimal hash value
```

The same input produces the same SHA-256 hash.

---

## 13. Events Module

### What is the Events module?

The Events module helps different parts of a program communicate with each other.

Think of a school bell.

1. Bell rings.
2. Students hear the bell.
3. Students go to their classrooms.

Here:
- Bell ringing = Event.
- Students listening = Event listeners.
- Bell = Event emitter.

### Purpose in a Project

We use events when we want one part of our application to notify another part that something has happened.

Examples:
- User registered.
- Payment completed.
- Order placed.
- File uploaded.
- Server started.

### Important Concepts

| Concept | Simple Explanation |
|---|---|
| Event | Something that happens in a program. |
| EventEmitter | An object that creates and manages events. |
| emit() | Sends or triggers an event. |
| on() | Listens for an event. |
| once() | Listens only one time. |
| removeListener() | Removes an event listener. |

### Import

```typescript
import { EventEmitter } from "node:events";
```

### Example

```typescript
import { EventEmitter } from "node:events";

const event = new EventEmitter();

// Listen for event
event.on("studentRegistered", () => {
    console.log("Student registration completed");
});

// Trigger event
event.emit("studentRegistered");
```

Output:

```text
Student registration completed
```

### Important EventEmitter Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `on()` | Listens for an event. |
| 2 | `emit()` | Triggers an event. |
| 3 | `once()` | Executes the listener only once. |
| 4 | `off()` | Removes a listener. |
| 5 | `removeListener()` | Removes a particular listener. |
| 6 | `removeAllListeners()` | Removes all listeners for an event. |
| 7 | `listenerCount()` | Counts listeners for an event. |
| 8 | `eventNames()` | Returns registered event names. |
| 9 | `setMaxListeners()` | Changes the maximum listener warning limit. |
| 10 | `getMaxListeners()` | Returns the maximum listener limit. |

**Remember:**

`emit()` = Send a notification.

`on()` = Listen for a notification.

---

## 14. Process Module

### What is the Process module?

The Process module gives information about the currently running Node.js program.

Think of it like a manager who knows everything about the running application.

It knows:
- Which Node.js version is running.
- Which folder the program is running from.
- Which environment variables are available.
- How much memory the application is using.
- Whether the application should stop.

### Purpose in a Project

1. Read environment variables.
2. Get the current working directory.
3. Check Node.js version.
4. Monitor memory usage.
5. Handle application shutdown.
6. Read command-line arguments.
7. Check application execution details.

### Import

The process object is globally available in Node.js.

We do not need to import it.

### Important Process Properties and Methods

| No. | Property / Method | Simple Explanation |
|---|---|---|
| 1 | `process.version` | Shows Node.js version. |
| 2 | `process.versions` | Shows versions of Node.js dependencies. |
| 3 | `process.platform` | Shows the operating system platform. |
| 4 | `process.arch` | Shows CPU architecture. |
| 5 | `process.cwd()` | Returns the current working directory. |
| 6 | `process.env` | Provides environment variables. |
| 7 | `process.argv` | Returns command-line arguments. |
| 8 | `process.pid` | Returns the process ID. |
| 9 | `process.memoryUsage()` | Shows memory used by the application. |
| 10 | `process.exit()` | Stops the Node.js process. |

### Example

```typescript
console.log("Node Version:", process.version);

console.log("Platform:", process.platform);

console.log("Architecture:", process.arch);

console.log("Current Folder:", process.cwd());

console.log("Process ID:", process.pid);

console.log("Arguments:", process.argv);

console.log("Memory:", process.memoryUsage());
```

Possible Output:

```text
Node Version: v22.0.0
Platform: win32
Architecture: x64
Current Folder: C:\project
Process ID: 12345
Arguments: [ ... ]
Memory: { ... }
```

### Important: process.env

`process.env` is very important in real projects.

It helps us store and access environment variables.

Example:

```typescript
console.log(process.env.PORT);
```

If our `.env` file contains:

```text
PORT=3000
```

After loading the `.env` file using a supported method or package, we can access:

```text
3000
```

We use environment variables for:
- Database URLs.
- API keys.
- Server ports.
- Secret keys.

**Important:** Never upload sensitive environment variables or secret keys to GitHub.

---

## 15. Streams

### What are Streams?

Streams help us read or write data in small pieces instead of loading everything into memory at once.

Think of filling a water tank using a pipe.

Water comes continuously through the pipe.

In the same way, data comes in small pieces called chunks.

### Why do we need Streams?

Suppose we have a 5 GB video file.

If we read the entire file at once, it may consume a lot of memory.

Instead, Streams allow us to process small pieces of the file.

### Purpose in a Project

1. Reading large files.
2. Writing large files.
3. Uploading files.
4. Downloading files.
5. Streaming videos.
6. Processing network data.

### Four Types of Streams

| No. | Stream Type | Simple Explanation |
|---|---|---|
| 1 | Readable | Used to read data. |
| 2 | Writable | Used to write data. |
| 3 | Duplex | Used to read and write data. |
| 4 | Transform | Used to read, change and write data. |

### Real-Life Examples

| Stream Type | Example |
|---|---|
| Readable | Reading a video file. |
| Writable | Saving a video file. |
| Duplex | Network socket communication. |
| Transform | Compressing a file. |

### Important Stream Methods

| No. | Method | Simple Explanation |
|---|---|---|
| 1 | `pipe()` | Connects one stream to another. |
| 2 | `read()` | Reads available data. |
| 3 | `write()` | Writes data into a stream. |
| 4 | `end()` | Finishes writing. |
| 5 | `on()` | Listens for stream events. |
| 6 | `destroy()` | Stops and destroys a stream. |
| 7 | `pause()` | Pauses reading. |
| 8 | `resume()` | Resumes reading. |
| 9 | `unpipe()` | Disconnects a piped stream. |
| 10 | `finished()` | Checks when a stream finishes or fails. |

### Example

Suppose we want to copy a large file.

```typescript
import * as fs from "node:fs";

const readStream = fs.createReadStream("input.txt");

const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File copied successfully");
});
```

Output:

```text
File copied successfully
```

### How Streams Work

1. Node.js opens the file.
2. It reads a small chunk.
3. It sends that chunk to the destination.
4. It reads the next chunk.
5. It continues until the file is finished.

**Important:** `pipe()` automatically handles backpressure for common stream pipelines. For more complex pipelines, Node.js provides `stream.pipeline()`.

---

## 16. URL Module

### What is the URL module?

The URL module helps us work with web addresses.

URL stands for Uniform Resource Locator.

Think of it like a home address.

It tells us where something is located on the internet.

Example:

```text
https://example.com:3000/students?id=10&name=Rahul
```

This URL contains different parts.

### Parts of a URL

| Part | Value | Simple Explanation |
|---|---|---|
| Protocol | `https:` | Communication method. |
| Hostname | `example.com` | Website name. |
| Port | `3000` | Server port. |
| Pathname | `/students` | Requested resource path. |
| Search | `?id=10&name=Rahul` | Query string. |
| Hash | `#section1` | Page section identifier. |

### Purpose in a Project

1. Read URL information.
2. Extract query parameters.
3. Get website hostname.
4. Get URL pathname.
5. Create URLs.
6. Modify URL parameters.
7. Handle API request URLs.

### Important URL Properties and Methods

| No. | Property / Method | Simple Explanation |
|---|---|---|
| 1 | `new URL()` | Creates a URL object. |
| 2 | `url.href` | Returns the complete URL. |
| 3 | `url.protocol` | Returns the protocol. |
| 4 | `url.hostname` | Returns the hostname. |
| 5 | `url.port` | Returns the port. |
| 6 | `url.pathname` | Returns the URL path. |
| 7 | `url.search` | Returns the query string. |
| 8 | `url.hash` | Returns the hash section. |
| 9 | `url.searchParams.get()` | Gets a query parameter value. |
| 10 | `url.searchParams.set()` | Adds or updates a query parameter. |

### Example

```typescript
const myURL = new URL(
    "https://example.com:3000/students?id=10&name=Rahul"
);

console.log("Complete URL:", myURL.href);

console.log("Protocol:", myURL.protocol);

console.log("Hostname:", myURL.hostname);

console.log("Port:", myURL.port);

console.log("Path:", myURL.pathname);

console.log("Search:", myURL.search);

console.log("ID:", myURL.searchParams.get("id"));

console.log("Name:", myURL.searchParams.get("name"));
```

Output:

```text
Complete URL: https://example.com:3000/students?id=10&name=Rahul

Protocol: https:

Hostname: example.com

Port: 3000

Path: /students

Search: ?id=10&name=Rahul

ID: 10

Name: Rahul
```

### Updating URL Parameters

```typescript
const myURL = new URL("https://example.com/students");

myURL.searchParams.set("id", "20");

myURL.searchParams.set("name", "Pratik");

console.log(myURL.href);
```

Output:

```text
https://example.com/students?id=20&name=Pratik
```

**Important:** The modern `URL` class is available globally in Node.js. The `node:url` module also provides URL-related utilities.

---

# Final Quick Revision

| No. | Module / File | Main Purpose |
|---|---|---|
| 1 | package.json | Stores project information and dependencies. |
| 2 | package-lock.json | Stores exact installed package versions. |
| 3 | tsconfig.json | Stores TypeScript configuration. |
| 4 | node_modules | Stores installed packages. |
| 5 | fs | Works with files and folders. |
| 6 | http | Creates HTTP servers and handles requests. |
| 7 | https | Creates secure HTTPS servers. |
| 8 | os | Provides computer and operating system information. |
| 9 | path | Works with file and folder paths. |
| 10 | assert | Checks whether code produces expected results. |
| 11 | Buffer | Handles binary data. |
| 12 | crypto | Provides cryptographic functionality. |
| 13 | events | Handles events and communication between program components. |
| 14 | process | Provides information about the running application. |
| 15 | streams | Processes data in small chunks. |
| 16 | URL | Works with web addresses and URL parameters. |



# Node.js Streams

## 1. What are Streams?

**What:** Streams allow us to read or write data in small pieces called chunks instead of loading the entire data at once.

**Why:** To save memory and handle large files efficiently.

**When:** When working with large files, videos, audio, uploads, downloads, etc.

**How:** Node.js processes data chunk by chunk.

**Example:** Uploading a 5 GB video without loading the entire video into memory.

## 2. Types of Streams

Node.js provides four main types of streams:

1. Readable Streams
2. Writable Streams
3. Duplex Streams
4. Transform Streams

## 3. Readable Streams

**What:** Readable Streams are used to read data from a source in chunks.

**Why:** To read large data without loading everything into memory.

**When:** When reading files, receiving HTTP requests, or reading data from a database stream.

**How:**

```typescript
import * as fs from "node:fs";

const readStream = fs.createReadStream("student.txt");

readStream.on("data", (chunk) => {
  console.log(chunk.toString());
});
```

**Explanation:**
1. `createReadStream()` creates a readable stream.
2. Node.js reads the file in small chunks.
3. The `data` event executes whenever a chunk is available.
4. `chunk.toString()` converts the Buffer into readable text.

## 4. Writable Streams

**What:** Writable Streams are used to write data into a destination in chunks.

**Why:** To write large amounts of data efficiently.

**When:** When saving uploaded files, writing logs, or creating large files.

**How:**

```typescript
import * as fs from "node:fs";

const writeStream = fs.createWriteStream("student.txt");

writeStream.write("Hello ");
writeStream.write("Node.js");

writeStream.end();
```

**Explanation:**
1. `createWriteStream()` creates a writable stream.
2. `write()` writes data into the file.
3. We can call `write()` multiple times.
4. `end()` tells the stream that no more data will be written.

**Output inside student.txt:**

```text
Hello Node.js
```

## 5. Duplex Streams

**What:** Duplex Streams can read and write data.

**Why:** To allow two-way communication.

**When:** When creating network connections or communicating between a client and server.

**How:** A TCP socket can receive data and send a response.

```typescript
import * as net from "node:net";

const server = net.createServer((socket) => {
  socket.on("data", (data) => {
    console.log("Received:", data.toString());

    socket.write("Hello Client");
  });
});

server.listen(3000);
```

**Explanation:**
1. `createServer()` creates a TCP server.
2. `socket.on("data")` receives data from the client.
3. `socket.write()` sends data back to the client.
4. The same socket supports both reading and writing.

## 6. Transform Streams

**What:** Transform Streams are a special type of Duplex Stream that read data, modify it, and produce new data.

**Why:** To change data while it is moving.

**When:** When converting text to uppercase, compressing files, or encrypting data.

**How:**

```typescript
import { Transform } from "node:stream";

const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});

upperCase.on("data", (chunk) => {
  console.log(chunk.toString());
});

upperCase.write("hello node.js");

upperCase.end();
```

**Output:**

```text
HELLO NODE.JS
```

**Explanation:**
1. `Transform` creates a transform stream.
2. The `transform()` method receives incoming data.
3. `toUpperCase()` converts the text into uppercase.
4. `callback(null, data)` sends the modified data forward.
5. The `data` event receives the transformed output.

## 7. pipe()

**What:** `pipe()` connects a Readable Stream to a Writable Stream.

**Why:** To transfer data automatically without manually handling every chunk.

**When:** When copying files or transferring data from one place to another.

**How:**

```typescript
import * as fs from "node:fs";

const readStream = fs.createReadStream("student.txt");

const writeStream = fs.createWriteStream("student-copy.txt");

readStream.pipe(writeStream);
```

Here, data flows from `student.txt` to `student-copy.txt`.

**How it works:**
1. `createReadStream()` reads the original file in chunks.
2. `pipe()` transfers those chunks automatically.
3. `createWriteStream()` writes the chunks into a new file.
4. The destination file receives the same content.

## 8. Stream Error Handling

**What:** Error handling means detecting and managing errors that happen while reading or writing data.

**Why:** To prevent unexpected failures and handle problems safely.

**When:** When reading missing files, writing files, or transferring data over a network.

**How:** Use `pipeline()` with `try...catch` to handle errors and clean up connected streams.

```typescript
import * as fs from "node:fs";
import { pipeline } from "node:stream/promises";

async function copyFile() {
  try {
    await pipeline(
      fs.createReadStream("student.txt"),
      fs.createWriteStream("student-copy.txt")
    );

    console.log("File copied successfully");

  } catch (error) {
    console.log("Error:", error);
  }
}

copyFile();
```

**Explanation:**
1. `pipeline()` connects the readable and writable streams.
2. Data moves from the source file to the destination file.
3. If an error occurs, the Promise rejects.
4. The `catch` block handles the error.
5. `pipeline()` also handles cleanup of the connected streams.

## 9. File Streaming

**What:** File Streaming means reading or writing files in small chunks instead of loading the complete file into memory.

**Why:** To handle large files efficiently and reduce memory usage.

**When:** When uploading, downloading, copying, or processing large files.

**How:**

```typescript
import * as fs from "node:fs";
import { pipeline } from "node:stream/promises";

async function copyFile() {
  await pipeline(
    fs.createReadStream("video.mp4"),
    fs.createWriteStream("video-copy.mp4")
  );

  console.log("Video copied successfully");
}

copyFile().catch(console.error);
```

**Output:**

```text
Video copied successfully
```

**Explanation:**
1. `createReadStream()` reads the video in chunks.
2. `pipeline()` transfers the chunks.
3. `createWriteStream()` writes the chunks into another file.
4. The complete video is copied without loading the entire file into memory.

## 10. pipeline()

**What:** `pipeline()` connects multiple streams and transfers data from one stream to another.

**Why:** To handle errors automatically and safely manage the connected streams.

**When:** When uploading, downloading, copying, or processing large files.

**How:**

```typescript
import * as fs from "node:fs";
import { pipeline } from "node:stream/promises";

async function copyFile() {
  try {
    await pipeline(
      fs.createReadStream("student.txt"),
      fs.createWriteStream("student-copy.txt")
    );

    console.log("File copied successfully");

  } catch (error) {
    console.log("Error:", error);
  }
}

copyFile();
```

### How Does pipeline() Work?

1. `createReadStream()` reads the original file in chunks.
2. `pipeline()` transfers those chunks.
3. `createWriteStream()` writes the chunks into a new file.
4. When everything finishes, `pipeline()` completes.
5. If an error occurs, it rejects the Promise and `catch` handles it.
6. Connected streams are cleaned up when an error occurs.

### Difference Between pipe() and pipeline()

| Point | `pipe()` | `pipeline()` |
|---|---|---|
| Purpose | Connects streams. | Connects multiple streams. |
| Data Transfer | Transfers data. | Transfers data. |
| Error Handling | Error handling needs extra care. | Handles errors and cleans up connected streams. |
| Cleanup | Does not automatically provide complete pipeline cleanup on errors. | Automatically handles cleanup of connected streams. |
| Usage | Good for simple stream connections. | Recommended for safer stream processing. |

**Easy way to remember:**

- `pipe()` = Connect and transfer data.
- `pipeline()` = Connect, transfer, and handle errors safely.

## 11. Quick Revision

| Concept | Main Purpose |
|---|---|
| Streams | Process data in chunks. |
| Readable | Read data. |
| Writable | Write data. |
| Duplex | Read and write data. |
| Transform | Read, modify, and write data. |
| `pipe()` | Connect streams and transfer data. |
| `pipeline()` | Connect streams, transfer data, and handle errors safely. |
| Error Handling | Handle stream errors. |
| File Streaming | Read or write large files efficiently. |

### Easy Way to Remember

- **Readable** = Take data.
- **Writable** = Save data.
- **Duplex** = Take and send data.
- **Transform** = Change data.
- **Pipe** = Connect streams.
- **Pipeline** = Connect, transfer, and handle errors.



# Node.js Streams

## 1. What are Streams?

- **What:** Streams allow us to read or write data in small pieces called chunks instead of loading the entire data at once.
- **Why:** To save memory and handle large amounts of data efficiently.
- **When:** When working with large files, videos, audio, uploads, downloads, etc.

## 2. Types of Streams

Node.js provides four main types of streams.

### 2.1 Readable Streams

- **What:** Readable Streams are used to read data from a source in chunks.
- **Why:** To read large amounts of data without loading everything into memory.
- **When:** When reading files, receiving HTTP requests, or reading data from a database stream.

### 2.2 Writable Streams

- **What:** Writable Streams are used to write data into a destination in chunks.
- **Why:** To write large amounts of data efficiently.
- **When:** When saving uploaded files, writing logs, or creating large files.

### 2.3 Duplex Streams

- **What:** Duplex Streams can both read and write data.
- **Why:** To allow two-way communication.
- **When:** When creating network connections or communicating between a client and server.

### 2.4 Transform Streams

- **What:** Transform Streams are a special type of Duplex Stream that read data, modify it, and produce new data.
- **Why:** To change data while it is moving.
- **When:** When converting text to uppercase, compressing files, or encrypting data.

## 3. pipe()

- **What:** `pipe()` connects a Readable Stream to a Writable Stream.
- **Why:** To transfer data automatically without manually handling every chunk.
- **When:** When copying files or transferring data from one place to another.

## 4. pipeline()

- **What:** `pipeline()` connects multiple streams and transfers data from one stream to another.
- **Why:** To handle errors automatically and safely manage connected streams.
- **When:** When uploading, downloading, copying, or processing large files.

### Difference Between pipe() and pipeline()

| `pipe()` | `pipeline()` |
|---|---|
| Connects streams. | Connects multiple streams. |
| Transfers data. | Transfers data and manages errors. |
| Error handling needs extra care. | Handles errors and cleans up connected streams. |
| Good for simple stream connections. | Recommended for safer stream processing. |

**Easy way to remember:**
- `pipe()` = Connect and transfer data.
- `pipeline()` = Connect, transfer, and handle errors safely.

## 5. Stream Error Handling

- **What:** Error handling means detecting and managing errors that happen while reading or writing data.
- **Why:** To prevent unexpected failures and handle problems safely.
- **When:** When reading missing files, writing files, or transferring data over a network.

## 6. File Streaming

- **What:** File Streaming means reading or writing files in small chunks instead of loading the complete file into memory.
- **Why:** To handle large files efficiently and reduce memory usage.
- **When:** When uploading, downloading, copying, or processing large files.

## 7. Quick Revision

| Concept | Main Purpose |
|---|---|
| Streams | Process data in chunks. |
| Readable | Read data. |
| Writable | Write data. |
| Duplex | Read and write data. |
| Transform | Read, modify, and produce data. |
| `pipe()` | Connect streams and transfer data. |
| `pipeline()` | Connect streams, transfer data, and handle errors safely. |
| Error Handling | Handle stream errors. |
| File Streaming | Read or write large files efficiently. |

## 8. Easy Way to Remember

- Readable = Take data.
- Writable = Save data.
- Duplex = Take and send data.
- Transform = Change data.
- Pipe = Connect streams.
- Pipeline = Connect and safely manage streams.
