// Frontend Health Check
async function testFrontendHealth() {
    const responseDiv = document.getElementById('frontend-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Loading...';
    
    try {
        const response = await fetch('/health');
        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        responseDiv.textContent = 'Error: ' + error.message;
    }
}

// API Backend Functions
async function testAPI() {
    const responseDiv = document.getElementById('api-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Loading...';
    
    try {
        const response = await fetch('/api/test');
        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        responseDiv.textContent = 'Error: ' + error.message;
    }
}

async function getProducts() {
    const responseDiv = document.getElementById('api-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Loading...';
    
    try {
        const response = await fetch('/api/products');
        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        responseDiv.textContent = 'Error: ' + error.message;
    }
}

async function getUsers() {
    const responseDiv = document.getElementById('api-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Loading...';
    
    try {
        const response = await fetch('/api/users');
        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        responseDiv.textContent = 'Error: ' + error.message;
    }
}

// Admin Backend Functions
async function testAdmin() {
    const responseDiv = document.getElementById('admin-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Loading...';
    
    try {
        const response = await fetch('/admin/test');
        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        responseDiv.textContent = 'Error: ' + error.message;
    }
}

async function getStats() {
    const responseDiv = document.getElementById('admin-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Loading...';
    
    try {
        const response = await fetch('/admin/stats');
        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        responseDiv.textContent = 'Error: ' + error.message;
    }
}

// Test All Services
async function testAllServices() {
    const responseDiv = document.getElementById('all-response');
    responseDiv.classList.add('show');
    responseDiv.textContent = 'Testing all services...\n\n';
    
    // Test Frontend
    try {
        const frontendRes = await fetch('/health');
        const frontendData = await frontendRes.json();
        responseDiv.textContent += '✅ Frontend:\n' + JSON.stringify(frontendData, null, 2) + '\n\n';
    } catch (error) {
        responseDiv.textContent += '❌ Frontend: ' + error.message + '\n\n';
    }
    
    // Test API Backend
    try {
        const apiRes = await fetch('/api/test');
        const apiData = await apiRes.json();
        responseDiv.textContent += '✅ API Backend:\n' + JSON.stringify(apiData, null, 2) + '\n\n';
    } catch (error) {
        responseDiv.textContent += '❌ API Backend: ' + error.message + '\n\n';
    }
    
    // Test Admin Backend
    try {
        const adminRes = await fetch('/admin/test');
        const adminData = await adminRes.json();
        responseDiv.textContent += '✅ Admin Backend:\n' + JSON.stringify(adminData, null, 2) + '\n\n';
    } catch (error) {
        responseDiv.textContent += '❌ Admin Backend: ' + error.message + '\n\n';
    }
}
