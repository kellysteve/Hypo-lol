exports.handler = async function(event, context) {
  return {
    statusCode: 200,
    body: JSON.stringify({
      name: "KellySteve Developer Bot",
      version: "1.0.0",
      status: "active",
      features: [
        "AI Coding Assistant",
        "GitHub Integration",
        "Netlify Deployment", 
        "Cloudflare DNS",
        "File Management",
        "Code Testing"
      ],
      endpoints: {
        telegram: "https://t.me/KellySteveDevBot",
        github: "https://github.com/kellysteve",
        website: "https://ktech.net.ng"
      }
    })
  };
};