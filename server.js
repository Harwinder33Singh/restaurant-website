const http = require('http');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');

// Create MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',  
    password: 'Ambala12',  
    database: 'bombayhouse_restaurant' 
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.log('Error connecting to MySQL:', err);
        console.log('Server will run without database connection.');
    } else {
        console.log('Connected to MySQL database');
    }
});

// MIME types for different file extensions
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Create server
const server = http.createServer((req, res) => {
    console.log('Request for: ' + req.url);

    // Handle API endpoint for products
    if (req.url === '/api/products') {
        // Fetch products from database
        db.query('SELECT * FROM Products ORDER BY RecNumber', (err, results) => {
            if (err) {
                console.error('Database error:', err);
            } else {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(results));
            }
        });
        return;
    }

    // Handle static file serving with new structure
    let filePath;

    if (req.url === '/') {
        filePath = './public/index.html';
    } else if (req.url.endsWith('.html')) {
        filePath = './public' + req.url;
    } else if (req.url.startsWith('/assets/')) {
        filePath = '.' + req.url;
    } else {
        // For any other files, try to find them in the root or assets
        filePath = '.' + req.url;
    }

    // Get file extension
    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    // Read and serve the file
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // File not found
                console.log('File not found:', filePath);
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                // Server error
                res.writeHead(500);
                res.end('Sorry, there was an error: ' + error.code + ' ..\n');
            }
        } else {
            // Success - serve the file
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

// Start server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log('Press Ctrl+C to stop the server');
});