import * as fs from "node:fs";

//create file
// writeFileSync() creates a file if it doesn't exist. If the file already exists, it replaces the old content.
fs.writeFileSync("nodeJsNotes.txt", "Hello, i am learning fs module");
console.log("file created succesfully !");

// read file
const data = fs.readFileSync("nodeJsNotes.txt", "utf-8"); // Without "utf-8", Node.js returns a Buffer instead of a string.
console.log("read file data: ", data);

// Append file
fs.appendFileSync("nodeJsNotes.txt", "\n i am learning typescript too.");
console.log("file appended ---> ");

// Delete file
// fs.unlinkSync("nodeJsNotes.txt");  // This operation permanently removes the file from the filesystem; it does not move it to the Recycle Bin.
console.log("File delelted ----> ");

// Rename file
fs.renameSync("nodeJsNotes.txt", "notes.txt");
console.log("File name change ---> ");

// Check Whether a File Exists
if (fs.existsSync("nodeJsNotes.txt")) {
  console.log("File is Exist");
} else {
  console.log("File Not Exist");
}

// Create a Folder
// fs.mkdirSync("uploads");
// console.log("Folder is created --> ");

// create nested folder
// fs.mkdirSync("node/notes", { recursive: true });
// console.log("nested folder created");

// Read Folder Contents – readdirSync()
const files = fs.readdirSync("node");
console.log("read folder: ", files); // It returns an array containing the names of files and folders.


