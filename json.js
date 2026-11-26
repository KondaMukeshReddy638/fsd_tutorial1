import http from "http";

const students = [];

const server = http.createServer((req, res) => {

    // CREATE - POST
    if (req.method === "POST" && req.url === "/students") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", () => {

            const newStudent = JSON.parse(body);

            students.push(newStudent);

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "student created successfully",
                data: newStudent
            }));
        });

    }

    // READ ALL - GET
    else if (req.method === "GET" && req.url === "/students") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Students read successfully",
            data: students
        }));

    }

    // UPDATE - PUT
    else if (
        req.method === "PUT" &&
        req.url.startsWith("/students/")
    ) {

        const studentId = parseInt(req.url.split("/")[2]);

        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", () => {

            const newStudent = JSON.parse(body);

            const studentIndex = students.findIndex(
                (stud) => stud.id === studentId
            );

            if (studentIndex === -1) {

                res.writeHead(404, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "student not found"
                }));

            } else {

                students[studentIndex] = {
                    ...students[studentIndex],
                    ...newStudent
                };

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "student updated successfully",
                    data: students[studentIndex]
                }));
            }
        });

    }

    // DELETE - DELETE
    else if (
        req.method === "DELETE" &&
        req.url.startsWith("/students/")
    ) {

        const studentId = parseInt(req.url.split("/")[2]);

        const studentIndex = students.findIndex(
            (stud) => stud.id === studentId
        );

        if (studentIndex === -1) {

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "student not found"
            }));

        } else {

            const student = students.splice(studentIndex, 1);

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "student deleted successfully",
                data: student
            }));
        }
    }

    // READ ONE - GET /students/id
    else if (
        req.method === "GET" &&
        req.url.startsWith("/students/")
    ) {

        const studentId = parseInt(req.url.split("/")[2]);

        const student = students.find(
            (stud) => stud.id === studentId
        );

        if (student) {

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "student read successfully",
                data: student
            }));

        } else {

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "student not found"
            }));
        }
    }

    // PAGE NOT FOUND
    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Page not found"
        }));
    }
});

server.listen(4000, () => {
    console.log("Server running at http://localhost:4000/");
});