//write a node.js program to create a basic HTTP server that handles different routes.
// The server should: display "home page" when user visits /.
// display "about page" when user visits /about.
//return a 404 status code and "Page not found" for any invalid url
//provide a link to return to the Home Page on the 404 page.
// run the server on port 3000.
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>Home Page</h1><p>Welcome to the home page!</p>');
    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About Page</h1><p>This is the about page.</p>');
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>Page Not Found</h1><p>The page you are looking for does not exist.</p><a href="/">Return to Home Page</a>');
    }
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});