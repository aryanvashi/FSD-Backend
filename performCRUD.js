//perform CRUD operations using 


// Create
fs.writeFileSync("data.txt", "Hello World");

// Read
console.log(fs.readFileSync("data.txt", "utf-8"));

// Update
fs.appendFileSync("data.txt", "\nWelcome to Node.js");

// Read Updated Data
console.log(fs.readFileSync("data.txt", "utf-8"));

// Delete
fs.unlinkSync("data.txt");
console.log("File Deleted Successfully");