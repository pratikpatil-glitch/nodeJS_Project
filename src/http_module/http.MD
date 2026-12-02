# Node.js HTTP and HTTPS Modules

## 1. What are HTTP and HTTPS Modules?

Both **HTTP** and **HTTPS** are built-in Node.js modules.

**HTTP** stands for Hypertext Transfer Protocol. They help us create servers and communicate with clients (such as browsers, mobile apps, and other servers).

### HTTPS Module

**HTTPS** stands for Hypertext Transfer Protocol Secure.

HTTPS is the secure version of HTTP.

It uses **TLS (Transport Layer Security)** to encrypt communication between the client and server.

**In simple language:**

- **HTTP:** Data travels without TLS encryption.
- **HTTPS:** Data is encrypted while travelling between the client and server.

### Uses of HTTP Module

The HTTP module is used to:

- Create an HTTP server.
- Receive requests from clients.
- Send responses to clients.
- Handle different HTTP methods like GET, POST, PUT, PATCH, and DELETE.
- Create APIs.

## 2. HTTP vs HTTPS

| Feature | HTTP | HTTPS |
|---|---|---|
| Full Form | Hypertext Transfer Protocol | Hypertext Transfer Protocol Secure |
| Security | No TLS encryption | Uses TLS encryption |
| Default Port | 80 | 443 |
| Certificate | Not required | Requires TLS certificate for server authentication |
| Data Protection | No TLS protection | Encrypts data in transit |
| Usage | Basic or local development servers | Secure websites and APIs |

## 3. Important HTTP Module Methods and Properties

| No. | Method / Property | Explanation |
|---|---|---|
| 1 | `http.createServer()` | Creates an HTTP server. |
| 2 | `server.listen()` | Starts the server on a particular port. |
| 3 | `server.close()` | Stops the server from accepting new connections. |
| 4 | `server.address()` | Returns information about the server address. |
| 5 | `server.on()` | Listens for server events. |
| 6 | `req.method` | Returns the HTTP request method (GET, POST, etc.). |
| 7 | `req.url` | Returns the requested URL path. |
| 8 | `req.headers` | Returns the request headers. |
| 9 | `req.on()` | Listens for incoming request data and events. |
| 10 | `res.writeHead()` | Sets the response status code and headers. |
| 11 | `res.setHeader()` | Sets a response header. |
| 12 | `res.write()` | Sends a part of the response. |
| 13 | `res.end()` | Finishes and sends the response. |
| 14 | `res.statusCode` | Sets the response status code. |

# HTTP Response Headers

## 1. What is a Response Header?

A **Response Header** is additional information sent by the server to the client along with the response.

**In simple words:**

When a browser requests data from a server, the server sends:

1. **Status Code** – Was the request successful?
2. **Response Headers** – What type of data is being sent? How should the browser handle it?
3. **Response Body** – The actual data (HTML, JSON, text, etc.).

## 2. Example of HTTP Response

```http
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-cache

{
  "message": "Success"
}
```

### Explanation

- `200 OK` – Request successful.
- `Content-Type` – Tells the client the response contains JSON.
- `Cache-Control` – Gives caching instructions.
- **Response Body** – Contains the actual message.


# HTTP Response Headers

| Header | Definition | Important Types / Options | When We Use It | How to Define / Code Example |
|---|---|---|---|---|
| `Content-Type` | Tells the client what type of data the server is sending in the response. It helps the browser or application understand how to read the response body. | `application/json` – JSON data<br>`text/html` – HTML page<br>`text/plain` – Normal text<br>`multipart/form-data` – Form data containing files and fields<br>`application/pdf` – PDF document | Used when sending API responses, HTML pages, text, images, or files. For example, when your Node.js API returns student details in JSON format, use `application/json`. | `res.setHeader("Content-Type", "application/json");`<br>`res.end(JSON.stringify({ message: "Success" }));` |
| `Set-Cookie` | Sends a cookie from the server to the browser. The browser stores the cookie and can send it back in future requests. | `HttpOnly` – Prevents JavaScript from accessing the cookie.<br>`Secure` – Sends cookie only over HTTPS.<br>`SameSite` – Controls cross-site cookie sending (`Strict`, `Lax`, `None`).<br>`Path` – Specifies the URL path where the cookie is available.<br>`Domain` – Specifies the domain for the cookie.<br>`Max-Age` – Cookie lifetime in seconds.<br>`Expires` – Cookie expiration date. | Used for login sessions, authentication, and remembering user preferences. For example, after successful login, the server can send a session cookie to the browser. | `res.setHeader("Set-Cookie", "sessionId=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600");`<br>Use Secure when serving over HTTPS. In production, use a proper session or cookie library where appropriate. |
| `Content-Length` | Specifies the size of the response body in bytes. It tells the client how much response data to expect. | Numeric byte value.<br>Example: `150`, `1024`, `5000`. | Used when the exact response body size is known. For example, when sending a fixed-size file or JSON response. Node.js can calculate this automatically in many situations, so manually setting it is often unnecessary. | `const data = JSON.stringify({ message: "Hello" });`<br>`res.setHeader("Content-Type", "application/json");`<br>`res.setHeader("Content-Length", Buffer.byteLength(data));`<br>`res.end(data);` |
| `Access-Control-Allow-Origin` | Specifies which website origin is allowed to access the server response through browser CORS rules. | `*` – Allows all origins for non-credentialed CORS requests.<br>Specific origin – Example: `http://localhost:5173`.<br>`null` – Allows the special `null` origin; use cautiously. | Used when your frontend and backend run on different origins. Example: React frontend runs on port `5173`, while Node.js backend runs on port `3000`. | `res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");`<br>Do not use `*` when allowing credentialed browser requests. |
| `Access-Control-Allow-Methods` | Specifies which HTTP methods a browser is allowed to use for cross-origin requests. | `GET` – Read data.<br>`POST` – Create data.<br>`PUT` – Replace data.<br>`PATCH` – Partially update data.<br>`DELETE` – Delete data.<br>`OPTIONS` – Check CORS permissions (preflight).<br>`HEAD` – Get response headers without a response body. | Used in CORS configuration when a frontend application needs to perform different operations on a backend API. | `res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");` |
| `Content-Encoding` | Tells the client which compression method was used to reduce the response body size. The client uses this information to decompress the response. | `gzip` – Gzip compression.<br>`br` – Brotli compression.<br>`deflate` – Deflate compression.<br>`identity` – No compression. | Used to reduce the amount of data transferred over the network. For example, large JSON responses or HTML pages can be compressed to improve loading performance. | `import { gzipSync } from "node:zlib";`<br>`const compressed = gzipSync("Hello Node.js");`<br>`res.setHeader("Content-Type", "text/plain");`<br>`res.setHeader("Content-Encoding", "gzip");`<br>`res.end(compressed);` |
| `X-Content-Type-Options` | A security header that tells the browser not to guess the content type of a response. | `nosniff` – Prevents MIME-type sniffing. | Used to improve website security. For example, it helps prevent a browser from treating a response as executable JavaScript when the server has declared it as plain text. | `res.setHeader("X-Content-Type-Options", "nosniff");` |
| `Authorization` | Carries authentication credentials from the client to the server. It helps the server verify who is making the request. It is generally a request header, not a response header. | `Basic` – Username and password encoded using Base64 (not encrypted by itself).<br>`Bearer` – Sends an access token.<br>`Digest` – Challenge-response authentication scheme.<br>API key – Often sent using a custom header such as `X-API-Key`; conventions vary. | Used when protecting APIs. For example, after login, the client sends an access token with each request so the backend can authenticate the user. | `const authHeader = req.headers.authorization;`<br>`if (authHeader?.startsWith("Bearer ")) {`<br>`    const token = authHeader.slice(7);`<br>`    console.log("Token:", token);`<br>`}` |