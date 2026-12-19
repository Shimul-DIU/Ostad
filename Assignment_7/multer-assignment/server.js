const express = require("express");
const multer = require("multer");
const path = require("path");
const app = express();


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});


const upload = multer({ storage: storage });

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/upload", upload.single("myfile"), (req, res) => {
    res.send("File uploaded successfully!");
});

app.post("/multiple", upload.array("myfiles", 5), (req, res) => {
    res.send("Multiple files uploaded successfully!");
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
