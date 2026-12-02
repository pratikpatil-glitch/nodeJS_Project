// import http from "node:http";

// //create server
// const server = http.createServer((req, res) => {
//   res.write("server is started .... "); // Writes data into the response.
//   res.end();
// });

// const port = 3000;
// server.listen(port, () => {
//   console.log(`\n server is Listning at port: ${port} `);
// });

import "dotenv/config";
// npm install dotenv : Because Node.js does not automatically read .env files. The dotenv package helps Node.js read values from a .env file and make them available through process.env.

import * as http from "node:http";

interface Student {
  id: number;
  name: string;
  age: number;
  course: string;
}

let students: Student[] = [
  { id: 1, name: "Rahul", age: 22, course: "Node.js" },
  { id: 2, name: "Amit", age: 23, course: "React.js" },
];

const prefix = "/students";

// Create HTTP Server
const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  const method = req.method;
  const url = req.url;

  console.log("req Object: ", req);
  console.log("URL object: ", url);

  // Get All Students
  if (method === "GET" && url === prefix) {
    res.statusCode = 200;

    res.end(
      JSON.stringify({
        message: "All Students",
        data: students,
      }),
    );
  }

  // GET: Get Single Student
  else if (method === "GET" && url?.startsWith(`${prefix}/`)) {
    console.log("Url Split", url.split("/")); // split covert into array

    const id = Number(url.split("/")[2]);

    const student = students.find((s) => s.id === id);

    if (!student) {
      res.statusCode = 404;
      res.end(JSON.stringify({ message: "Student Not Found" }));
      return;
    }

    res.statusCode = 200;

    res.end(
      JSON.stringify({
        message: "Student Found",
        data: student,
      }),
    );
  }

  // POST: Add New Student
  else if (method === "POST" && url === prefix) {
    let body = "";

    req.on("data", (data) => {
      body += data;
    });

    req.on("end", () => {
      // JSON string into object
      const newStudent = JSON.parse(body);

      // Create new ID
      const student = {
        id: students.length + 1,
        ...newStudent,
      };

      students.push(student);

      res.statusCode = 201;

      res.end(
        JSON.stringify({
          message: "Student Added Successfully",
          data: student,
        }),
      );
    });
  }

  // PUT: Update Student
  else if (method === "PUT" && url?.startsWith(`${prefix}/`)) {
    const id = Number(url.split("/")[2]);
    let body = "";

    req.on("data", (data) => {
      body += data;
    });

    req.on("end", () => {
      const updatedData = JSON.parse(body);
      const index = students.findIndex((s) => s.id === id);

      if (index === -1) {
        res.statusCode = 404;
        res.end(
          JSON.stringify({
            message: "Student Not Found",
          }),
        );
        return;
      }

      students[index] = {
        id,
        ...updatedData,
      };

      res.statusCode = 200;

      res.end(
        JSON.stringify({
          message: "Student Updated Successfully",
          data: students[index],
        }),
      );
    });
  }

  // DELETE: Delete Student
  else if (method === "DELETE" && url?.startsWith(`${prefix}/`)) {
    const id = Number(url.split("/")[2]);
    const exists = students.some((s) => s.id === id);

    if (!exists) {
      res.statusCode = 404;

      res.end(
        JSON.stringify({
          message: "Student Not Found",
        }),
      );

      return;
    }

    students = students.filter((s) => s.id !== id);

    res.statusCode = 200;

    res.end(
      JSON.stringify({
        message: "Student Deleted Successfully",
      }),
    );
  }

  // 404: Route Not Found
  else {
    res.writeHead(404, {
      "Content-Type": "application/json",
    });

    res.write(
      JSON.stringify({
        message: "Route Not Found",
      }),
    );

    res.end();
  }
});

const PORT = process.env.PORT;
const API_URL = process.env.API_URL;

// Start Server
server.listen(PORT, () => {
  console.log(`Server running at ${API_URL}`);
});
