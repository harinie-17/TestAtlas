
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Atlas Database Connected");
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err.message);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
