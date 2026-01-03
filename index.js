const express = require("express");
require("dotenv").config();
const dbconnection = require("./config/dbconnection");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const bloodrequestRoutes = require("./routes/bloodrequestRoutes");
const cors = require("cors");


const app= express(); 

app.use(express.json());
app.use(cors());
app.use("/api",userRoutes);
app.use("/auth",authRoutes);
app.use("/appointments",appointmentRoutes);
app.use("/bloodrequest",bloodrequestRoutes);

dbconnection();
app.listen(process.env.port,() =>{
    console.log(`server runinng on ${process.env.port}`);
});