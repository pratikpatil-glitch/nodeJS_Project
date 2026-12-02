import os from "node:os";

console.log("\n Os platfrom: ", os.platform());
console.log("\n CPU architecture: ", os.arch());
console.log("\n Returns Os name: ", os.type());
console.log("\n Returns Os version: ", os.release());
console.log("\n hostname: ", os.hostname());
console.log("\n total RAM : ", os.totalmem() / 1024 ** 3); //kb(1) -> MB(2) -> GB(3) : 1 KB -> 1024 Bytes
console.log("\n total free RAM: ", os.freemem());
console.log("\n Os platfrom: ", os.platform());
console.log("\n information about the CPU cores: ", os.cpus());
console.log("\n network interfaces and IP addresses: ", os.networkInterfaces());
console.log("\nUsername:", os.userInfo());
