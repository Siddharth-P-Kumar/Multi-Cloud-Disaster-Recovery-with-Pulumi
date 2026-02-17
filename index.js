const express = require('express');
const app = express();

const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send('Hello from AWS!');
});

app.get('/api/region', (req, res) => {
  // Check K_SERVICE first (GCP Cloud Run)
  if (process.env.K_SERVICE) {
    return res.send('Hello from GCP Cloud Run!');
  }
  
  // Check AWS_REGION (AWS)
  if (process.env.AWS_REGION) {
    return res.send(`Hello from ${process.env.AWS_REGION}!`);
  }
  
  // Default to local
  res.send('Hello from local!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
