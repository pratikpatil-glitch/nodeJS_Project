/* 
  - Path module is a built-in module in Node.js used to work with file and folder paths.
  - In simple words, the Path module helps us create, manage, join, and understand file paths.
*/

import path from "node:path";
import { fileURLToPath } from "node:url";

// 1. path.basename() method
const filePath =
  "C:\Users\prati\OneDrive\Desktop\Thinkitive\NODEJS_projects\node_typescript\src\path_module\path_code.ts";

console.log("Path basename: ", path.basename(filePath));

// path.dirname(): Returns the directory or parent folder of a file path.
console.log("Directory name: ", path.dirname(filePath));

// path.extname(): Returns the file extension.
console.log("file extensions: ", path.extname(filePath));

// path.join()
// Different operating systems use different path separators.
// - Windows: \
// - Linux/macOS: /
const pathJoin = path.join("dist", "AsyncFile.js");
console.log("join path: ", pathJoin);

// path.resolve(): Converts a path into an absolute path.
// 1. Relative Path: A path based on the current working directory: example: uploads/photo.png

// 2. Absolute Path: A complete path starting from the root: Example: C:\Users\Pratik\project\uploads\photo.png

const filePathAb = path.resolve("uploads", "photo.png");
console.log("\nAbsolute path: ", filePathAb);

// path.parse(): Breaks a complete file path into separate parts.
const result = path.parse(filePathAb);
console.log("\nparse file path: ", result);

// path.format(): Creates a file path from an object. It is the opposite of parse().
const filePathFormat = path.format({
  dir: "C:/Users/Prati\OneDrive\Desktop\Thinkitive\NODEJS_projects\node_typescript\src\path_module",
  name: "path_notes",
  ext: ".txt",
});
console.log("\n path format: ", filePathFormat);

// path.isAbsolute()
console.log(
  "\nCheck is absolute path ?: ",
  path.isAbsolute(
    "C:/Users/Prati\OneDrive\Desktop\Thinkitive\NODEJS_projects\node_typescript\src\path_module",
  ),
);


/* 
part of commonJs module (__dirname,  __filename):

What is __dirname? It gives the directory path of the current JavaScript file.

What is __filename? It gives the complete path of the current JavaScript file.

But remember, your project uses:

Therefore, __dirname and __filename are not directly available in ES Modules.

We can use import.meta.url instead.

*/
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log("File:", __filename);
console.log("Directory:", __dirname);

console.log(process.cwd());// current working directory

