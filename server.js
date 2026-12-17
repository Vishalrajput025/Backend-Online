const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hare Krishna");
})
app.listen(3000);