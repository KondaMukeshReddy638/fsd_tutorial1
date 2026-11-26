const url = new URL("http://localhost:3000/student?search=yashu&sort=asc#hash");

console.log(url.protocol);
console.log(url.hostname);
console.log(url.port);
console.log(url.pathname);
console.log(url.searchParams);
console.log(url.hash);