import * as http from "node:http";
import * as fs from "node:fs";
import * as fsp from "node:fs/promises";
import * as path from "node:path";
import { pipeline } from "node:stream/promises";
import { randomBytes } from "node:crypto";

// Folder where uploaded files will be stored
const UPLOAD_DIR = path.resolve("uploads");
const PORT = 8000;

// Send JSON response
function sendJSON(res: http.ServerResponse, statusCode: number, data: unknown) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
  });

  res.end(JSON.stringify(data));
}

// Handle all API requests
async function handleRequest(
  req: http.IncomingMessage,
  res: http.ServerResponse,
) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const method = req.method;
  const pathname = url.pathname;

  try {
    console.log("http ----> : ", http.IncomingMessage);
    console.log("http ----> : ", http.ServerResponse);

    // 1. UPLOAD FILE
    if (method === "POST" && pathname === "/upload") {
      const fileId = randomBytes(6).toString("hex");
      const filePath = path.join(UPLOAD_DIR, fileId);

      try {
        // Read request chunks and write them directly to a file
        await pipeline(req, fs.createWriteStream(filePath, { flags: "wx" })); // w = write and x = fail if the file already exists
      } catch (error) {
        // Remove incomplete file if upload fails
        await fsp.rm(filePath, { force: true });
        throw error;
      }

      return sendJSON(res, 201, {
        message: "File uploaded successfully",
        id: fileId,
        downloadUrl: `/download/${fileId}`,
      });
    }

    // 2. GET ALL UPLOADED FILES
    if (method === "GET" && pathname === "/files") {
      const fileNames = await fsp.readdir(UPLOAD_DIR);
      console.log(fileNames);

      return sendJSON(res, 200, {
        message: "Uploaded files",
        fileNames,
      });
    }

    // 3. DOWNLOAD FILE
    if (method === "GET" && pathname.startsWith("/download/")) {
      const fileId = pathname.split("/")[2];

      if (!fileId) {
        return sendJSON(res, 400, {
          message: "Invalid file ID",
        });
      }

      const filePath = path.join(UPLOAD_DIR, fileId);

      try {
        await fsp.access(filePath);
      } catch {
        return sendJSON(res, 404, {
          message: "File not found",
        });
      }

      res.writeHead(200, {
        "Content-Type": "application/octet-stream", // octet-stream: universal standard label for "treat this as raw file bytes
        "Content-Disposition": `attachment; filename="${fileId}"`, // inline
      });

      // Read file in chunks and send chunks to client
      await pipeline(fs.createReadStream(filePath), res);

      return;
    }

    // 4. DELETE FILE
    if (method === "DELETE" && pathname.startsWith("/files/")) {
      const fileId = pathname.split("/")[2];

      if (!fileId) {
        return sendJSON(res, 400, {
          message: "Invalid file ID",
        });
      }

      const filePath = path.join(UPLOAD_DIR, fileId);

      try {
        await fsp.unlink(filePath);
      } catch (error) {
        return sendJSON(res, 404, {
          message: "File not found",
        });
      }

      return sendJSON(res, 200, {
        message: "File deleted successfully",
        id: fileId,
      });
    }

    // 5. UNKNOWN ROUTE
    return sendJSON(res, 404, {
      message: "Route not found",
    });
  } catch (error) {
    console.error("Server Error:", error);

    if (!res.headersSent && !res.destroyed) {
      sendJSON(res, 500, {
        message: "Internal Server Error",
      });
    } else if (!res.destroyed) {
      res.destroy();
    }
  }
}

// Start server
async function startServer() {
  await fsp.mkdir(UPLOAD_DIR, { recursive: true });

  const server = http.createServer((req, res) => {
    void handleRequest(req, res);
  });

  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
