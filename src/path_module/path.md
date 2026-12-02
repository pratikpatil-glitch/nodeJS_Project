Here is the clean Markdown format. You can directly copy and paste it into your VS Code `.md` file.

# **Path Module Methods**

| No. | Method                    | Explanation                                                             | Example                                                         |
| --- | ------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1   | `path.basename()`         | Returns the file name from a complete path.                             | `path.basename("C:/Users/Pratik/notes.txt")` → `notes.txt`      |
| 2   | `path.dirname()`          | Returns the parent directory of a file path.                            | `path.dirname("C:/Users/Pratik/notes.txt")` → `C:/Users/Pratik` |
| 3   | `path.extname()`          | Returns the file extension.                                             | `path.extname("notes.txt")` → `.txt`                            |
| 4   | `path.join()`             | Joins multiple path segments into one path using the correct separator. | `path.join("uploads", "images", "photo.png")`                   |
| 5   | `path.resolve()`          | Converts path segments into an absolute path.                           | `path.resolve("uploads", "photo.png")`                          |
| 6   | `path.parse()`            | Breaks a complete path into separate properties.                        | `path.parse("C:/Users/Pratik/notes.txt")`                       |
| 7   | `path.format()`           | Creates a path from an object containing path properties.               | `path.format({ dir: "C:/Users", name: "notes", ext: ".txt" })`  |
| 8   | `path.isAbsolute()`       | Checks whether a path is absolute or relative.                          | `path.isAbsolute("C:/notes.txt")` → `true`                      |
| 9   | `path.normalize()`        | Cleans unnecessary separators and resolves `.` and `..` segments.       | `path.normalize("uploads//images/../photo.png")`                |
| 10  | `path.relative()`         | Returns the relative path from one location to another.                 | `path.relative("src", "uploads/photo.png")`                     |
| 11  | `path.sep`                | Returns the path separator used by the operating system.                | Windows → `\`, Linux → `/`                                      |
| 12  | `path.delimiter`          | Returns the separator used between paths in environment variables.      | Windows → `;`, Linux → `:`                                      |
| 13  | `path.toNamespacedPath()` | Converts a path to a Windows namespaced path when supported.            | `path.toNamespacedPath("C:\\Users\\notes.txt")`                 |

# **Important Concepts Related to Paths**

| Concept            | Explanation                                                                 | Example                     |
| ------------------ | --------------------------------------------------------------------------- | --------------------------- |
| **Absolute Path**  | Complete path starting from the root.                                       | `C:/Users/Pratik/notes.txt` |
| **Relative Path**  | Path based on the current working directory or another reference directory. | `uploads/notes.txt`         |
| **Path Separator** | Separates folder names in a path.                                           | `\` or `/`                  |
| **Root Directory** | Starting location of a filesystem path.                                     | `C:/`                       |
| `process.cwd()`    | Returns the current working directory from which Node.js was started.       | `process.cwd()`             |
| `__dirname`        | Gives the directory of the current module in CommonJS.                      | `__dirname`                 |
| `__filename`       | Gives the complete file path of the current module in CommonJS.             | `__filename`                |
| `import.meta.url`  | Gives the current module's URL in ES Modules.                               | `import.meta.url`           |

# **Difference Between Important Methods**

| Methods / Concepts          | Difference                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `basename()` vs `dirname()` | `basename()` returns the file name; `dirname()` returns the parent directory.                   |
| `join()` vs `resolve()`     | `join()` combines path segments; `resolve()` produces an absolute path.                         |
| `parse()` vs `format()`     | `parse()` converts a path into an object; `format()` converts an object into a path.            |
| `sep` vs `delimiter`        | `sep` separates folders; `delimiter` separates multiple paths in environment variables.         |
| Absolute vs Relative Path   | Absolute gives the complete location; relative gives a location based on a reference directory. |

**Note:** In Node.js ES Modules (TypeScript configured for ESM), `__dirname` and `__filename` are not directly available like in CommonJS. You can use `import.meta.url` to work with the current module's location.