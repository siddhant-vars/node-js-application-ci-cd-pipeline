import express from "express";
const app = express();

const PORT = process.env.port ?? 8080;

app.get("/",(req, res) => {
    return res.json({message: "hello everyone"})
})

app.listen(PORT, () => {
    console.log(`Server is up and listening on Port: ${PORT}`)
})