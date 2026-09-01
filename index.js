//console.log("helloworld");
const os = require("os");
console.log("Free Memory: " + os.freemem());
console.log("Total Memory: " + os.totalmem());
console.log("Platform: " + os.platform());
console.log("Architecture: " + os.arch());
console.log("CPU: " + os.cpus());
console.log("Home Directory: " + os.homedir());
console.log("Hostname: " + os.hostname());