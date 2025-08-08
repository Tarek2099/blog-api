const express = require('express');
const app = express();
const port = process.env.PORT || 5050

// Middleware 
app.use(express.json());

// GET method for home page
app.get("/", (req, res) => {
    res.send("Welcome to my Blog");
})

// GET method for posts page
const router = require('./src/routes/blogRoute');
app.use('/posts/', router);

app.listen(port, () => {
    console.log("Server is running");
})