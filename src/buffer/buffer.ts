// 1. Import Buffer from Node.js
import { Buffer } from "buffer";

// 2. Create Buffer from a string: Converts the given string into binary data (Buffer).
const buffer1 = Buffer.from("Hello Node.js");
console.log("1. Buffer from String:", buffer1);

// 3. Convert Buffer into String:  Converts binary data back into readable text.
const text = buffer1.toString();
console.log("\n2. Buffer to String:", text);

// 4. Create Buffer using alloc():  Creates a new Buffer of 5 bytes, initialized with zeros.
const buffer2 = Buffer.alloc(5);
console.log("\n3. Buffer Alloc:", buffer2);

// 5. Create Buffer using alloc() with a value:  Creates a 5-byte Buffer filled with the value 65 (ASCII A).
const buffer3 = Buffer.alloc(5, 65); // 65/16 (decimal ---to---> hexa )
console.log("\n4. Buffer Alloc with Value:", buffer3);

// 6. Create Buffer using allocUnsafe(): Creates a 5-byte Buffer without initializing its contents.
// Important: It may contain old memory data. Always overwrite before reading.
const buffer4 = Buffer.allocUnsafe(5);
buffer4.fill(0);
console.log("\n5. Buffer Alloc Unsafe:", buffer4);

// 7. Check Buffer length: Returns the total number of bytes in the Buffer.
console.log("\n6. Buffer Length:", buffer1.length);

// 8. Access Buffer data using index: Returns the byte value at index 0. H has ASCII value 72.
console.log("\n7. First Byte:", buffer1[0]);

// 9. Convert Buffer into hexadecimal: Displays Buffer data in hexadecimal format.
console.log("\n8. Hexadecimal:", buffer1.toString("hex"));

// 10. Convert Buffer into Base64: Converts Buffer data into Base64 format.
console.log("\n9. Base64:", buffer1.toString("base64"));

// 11. Copy Buffer: Copies data from buffer1 into a new Buffer.
const buffer5 = Buffer.alloc(buffer1.length);
buffer1.copy(buffer5);
console.log("\n10. Copied Buffer:", buffer5.toString());

// 12. Compare Buffers: Compares two Buffers. Returns 0 when both contain the same data.
const buffer6 = Buffer.from("Hello");
const buffer7 = Buffer.from("Hello");
console.log("\n11. Buffer Compare:", Buffer.compare(buffer6, buffer7));

// 13. Check whether a value is a Buffer: Returns true if the given value is a Buffer.
console.log("\n12. Is Buffer:", Buffer.isBuffer(buffer1));

// 14. Concatenate Buffers: Combines multiple Buffers into one Buffer.
const buffer8 = Buffer.concat([Buffer.from("Hello "), Buffer.from("World")]);
console.log("\n13. Buffer Concatenation:", buffer8.toString());

// 15. Write data into Buffer: Writes the string "Node" into a newly created 10-byte Buffer.
const buffer9 = Buffer.alloc(10);
buffer9.write("Node");
console.log("\n14. Buffer Write:", buffer9.toString());

// 16. Check Buffer byte length: Returns how many bytes a string requires when encoded as UTF-8.
console.log("\n15. Byte Length:", Buffer.byteLength("Hello"));
