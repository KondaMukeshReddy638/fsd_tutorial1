const http = require('http');

const server = http.createServer((req, res) => {

    // Create student
    if (req.method === 'POST' && req.url === '/students') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<h1>Student Created</h1>');
        res.end();
    }

    // Read all students
    else if (req.method === 'GET' && req.url === '/students') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<h1>Students List</h1>');
        res.end();
    }

    // Read student details
    else if (req.method === 'GET' && req.url === '/student/1') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<h1>Student Detail</h1>');
        res.end();
    }

    // Update student
    else if (req.method === 'PUT' && req.url === '/student/1') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<h1>Student Updated</h1>');
        res.end();
    }

    // Delete student
    else if (req.method === 'DELETE' && req.url === '/student/1') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('<h1>Student Deleted</h1>');
        res.end();
    }

    // Route not found
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.write('<h1>404 - Page Not Found</h1>');
        res.end();
    }
});

server.listen(4000, () => {
    console.log('Server running at http://localhost:4000/students');
});