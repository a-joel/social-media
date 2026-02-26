const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
const connectDB = require('./dbConnection/dbConnection');
const userRoutes = require('./routes/userRoutes');

const PORT = process.env.PORT || 8080;

app.use(cors());
connectDB();
app.use(express.json());
app.use('/api', userRoutes);
app.get('/', (req, res) => {
  res.json('Hello from the backend!');
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});