const express = require("express");
const os = require("os");
const app = express();
const port = 3000;

app.get("/admin", (req, res) => {
	res.send(`
        <body style="background-color: #f0f0f0; text-align: center; font-family: sans-serif;">
            <h1 style="color: red;">Admin Dashboard</h1>
            <p>Instance: <strong>${os.hostname()}</strong></p>
        </body>
    `);
});

app.listen(port, "0.0.0.0", () => console.log("Admin service ready"));
