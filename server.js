const express = require("express");
const connectDb=require("./config/dbConnection");
const errorHandler=require("./middleware/errorHandler");
const dotenv = require("dotenv").config();

connectDb();
const app= express();

const port= process.env.PORT || 5000;

app.use(express.json()); //middleware
app.use("/api/contacts", require("./routes/contactRoutes"));  //express middleware
app.use(errorHandler);

app.listen(port, () => {
    console.log(`server running on port ${port}`);
});