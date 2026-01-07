const http = require('http');
const url = require('url');
const os = require('os');

const PORT = process.env.PORT || 3000;

const products = [
    { id: 1, name: 'Laptop', price: 25000, stock: 15 },
    { id: 2, name: 'Mouse', price: 500, stock: 50 },
    { id: 3, name: 'Keyboard', price: 1500, stock: 30 },
    { id: 4, name: 'Monitor', price: 8000, stock: 20 }
];

const users = [
    { id: 1, name: 'สมชาย ใจดี', email: 'somchai@example.com', role: 'customer' },
    { id: 2, name: 'สมหญิง รักสวย', email: 'somying@example.com', role: 'customer' },
    { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'admin' }
];

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    if (pathname === '/test') {
        res.writeHead(200);
        res.end(JSON.stringify({
            service: 'API Backend',
            technology: 'Node.js',
            hostname: os.hostname(),
            port: PORT,
            message: 'API Backend is working!',
            timestamp: new Date().toISOString()
        }));
    }
    else if (pathname === '/products') {
        res.writeHead(200);
        res.end(JSON.stringify({
            service: 'API Backend',
            endpoint: '/products',
            data: products,
            total: products.length
        }));
    }
    else if (pathname === '/users') {
        res.writeHead(200);
        res.end(JSON.stringify({
            service: 'API Backend',
            endpoint: '/users',
            data: users,
            total: users.length
        }));
    }
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: 'Not Found',
            message: `Endpoint ${pathname} not found`
        }));
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`⚙️ API Backend running on port ${PORT}`);
});
