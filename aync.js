const fs = require("fs");
console.log("Asynchronous");
fs.writeFile("async.txt", "Hello World!", (err) => {
    if (err) throw err;
    console.log("File is created");
    fs.readFile("async.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log(data);
        fs.appendFile("async.txt", "\nWelcome to Node.js", (err) => {
            if (err) throw err;
            console.log("Data appended");
            fs.unlink("async.txt", (err) => {
                if (err) throw err;
                console.log("File deleted successfully");
            });
        });
    });
});