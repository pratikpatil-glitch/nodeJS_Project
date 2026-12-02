import { error } from "node:console";
import fs from "node:fs";
import fsPromise from "node:fs/promises";

/* Three ways to perform asynchronous operations 
   1. Callback: A function that runs after an operation finishes
   2. Promise: An object representing a future result
   3. Async/Await: A simpler way to write Promise-based code
*/

// # 1. Callbacks

// writeFile() :
// fs.writeFile("typescipt.txt", "Hello, i am learning typescirpt", (err) => {
//   if (err) {
//     console.log("Error: ", err);
//     return;
//   }
//   console.log("file is created succefully");
// });

// read file
fs.readFile("typescipt.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Error: ", err);
    return;
  }
  console.log("File data: ", data);
});

//append
fs.appendFile("typescript.txt", "\n now i am learning file system", (err) => {
  if (err) {
    console.log("Error:", err);
    return;
  }

  console.log("Content added successfully!");
});

// delete
// fs.unlink("typescript.txt", (err) => {});

//Create Folder
// fs.mkdir("tecnologies", (err) => {});

// #2. Promise? A Promise is an object that represents the result of an operation that may finish in the future.
// write file
fsPromise
  .writeFile("promisesFile", "Hello learn fs module using promises")
  .then(() => {
    console.log("file is created sussfually");
  })
  .catch((error) => {
    console.log("Error msg: ", error);
  });

// read file
fsPromise
  .readFile("promisesFile", "utf-8")
  .then((data) => {
    console.log("data: ", data);
  })
  .catch((error) => {
    console.log("Error read file: ", error);
  });

// Add Content
// fs.appendFile("notes.txt", "\nWelcome to Node.js")

// Delete a File
// fs.unlink("notes.txt")

// # 3. Async/Await

// create file
async function createFile() {
  await fsPromise.writeFile("demo.txt", "Hello World");
  console.log("File created successfully!");
}
createFile();

// read file
async function readFile() {
  try {
    const data = await fsPromise.readFile("unknown.txt", "utf-8");

    console.log(data);
  } catch (error) {
    console.log("Something went wrong:", error);
  }
}
readFile();

async function fileOperations() {
  // Create file
  await fsPromise.writeFile("student.txt", "My name is Pratik");

  console.log("File created!");

  // Read file
  const data = await fsPromise.readFile("student.txt", "utf-8");

  console.log("File Content:", data);

  // Add new content
  await fsPromise.appendFile("student.txt", "\nI am learning Node.js");

  console.log("Content added!");

  // Read updated file
  const updatedData = await fsPromise.readFile("student.txt", "utf-8");

  console.log("Updated Content:", updatedData);
}

fileOperations();
