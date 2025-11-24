const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'online', 
    service: 'KellySteve Developer Bot',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/features', (req, res) => {
  res.json({
    features: [
      "AI Coding Assistant",
      "GitHub Integration", 
      "Netlify Deployment",
      "Cloudflare DNS Management",
      "File Sharing",
      "Code Storage"
    ]
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
  console.log(`📖 Documentation: http://localhost:${port}`);
});