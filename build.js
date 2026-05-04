const fs = require('fs');
const path = require('path');

// Build script for GitHub Pages deployment
console.log('🚀 Building static site for GitHub Pages...');

// Create dist directory
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true });
}
fs.mkdirSync(distDir, { recursive: true });

// Copy public files to dist
const publicDir = path.join(__dirname, 'public');
const copyDir = (src, dest) => {
    const entries = fs.readdirSync(src, { withFileTypes: true });
    
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        
        if (entry.isDirectory()) {
            fs.mkdirSync(destPath, { recursive: true });
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
};

copyDir(publicDir, distDir);

// Create a static index.html for GitHub Pages
const staticIndex = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio Builder - Create Your Professional Portfolio</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="container">
        <div class="form-header">
            <h1>🎨 Portfolio Builder</h1>
            <p>Create your professional multi-page portfolio website</p>
        </div>
        
        <div class="hero-section">
            <h2>Welcome to Portfolio Builder</h2>
            <p>This is a static version of the Portfolio Builder application.</p>
            <p>To use the full application with portfolio creation, please run it locally.</p>
            
            <div class="cta-buttons">
                <a href="/form.html" class="btn btn-primary btn-large">View Portfolio Form</a>
                <a href="/templates.html" class="btn btn-secondary btn-large">Browse Templates</a>
            </div>
        </div>
        
        <div class="features-section">
            <h2>Features</h2>
            <div class="features-grid">
                <div class="feature-card">
                    <h3>🎨 Multiple Themes</h3>
                    <p>Choose from 6 beautiful color themes</p>
                </div>
                <div class="feature-card">
                    <h3>📄 Template Styles</h3>
                    <p>5 different portfolio templates</p>
                </div>
                <div class="feature-card">
                    <h3>📱 Responsive Design</h3>
                    <p>Works on all devices</p>
                </div>
                <div class="feature-card">
                    <h3>🚀 Multi-Page</h3>
                    <p>Complete portfolio websites</p>
                </div>
            </div>
        </div>
        
        <div class="demo-section">
            <h2>Try It Locally</h2>
            <p>To create portfolios, run the application locally:</p>
            <div class="code-block">
                <code>git clone https://github.com/Samri0821/portfolio-builder.git<br>
cd portfolio-builder<br>
npm install<br>
npm start</code>
            </div>
            <p>Then visit <a href="http://localhost:3000">http://localhost:3000</a></p>
        </div>
    </div>
    
    <style>
        .hero-section {
            text-align: center;
            padding: 60px 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            margin: 40px 0;
            border-radius: 15px;
        }
        
        .features-section {
            margin: 60px 0;
        }
        
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            margin-top: 30px;
        }
        
        .feature-card {
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            text-align: center;
            border: 2px solid #667eea;
        }
        
        .demo-section {
            background: #f8f9fa;
            padding: 40px;
            border-radius: 15px;
            margin: 60px 0;
        }
        
        .code-block {
            background: #2c3e50;
            color: #ecf0f1;
            padding: 20px;
            border-radius: 8px;
            font-family: 'Courier New', monospace;
            margin: 20px 0;
            overflow-x: auto;
        }
        
        .code-block a {
            color: #3498db;
        }
    </style>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, 'index.html'), staticIndex);

// Create a 404 page for GitHub Pages
const notFoundPage = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Not Found - Portfolio Builder</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>404 - Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
            <a href="/" class="btn btn-primary">Go Home</a>
        </div>
    </div>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, '404.html'), notFoundPage);

console.log('✅ Static site built successfully!');
console.log('📁 Files ready in /dist directory');
console.log('🌐 Ready for GitHub Pages deployment!');
