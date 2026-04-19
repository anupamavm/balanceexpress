const express = require("express");
const os = require("os"); // Import the OS module
const app = express();
const port = 3000;

// Get the unique container ID/hostname
const containerId = os.hostname();

app.get("/", (req, res) => {
	console.log(`Request handled by container: ${containerId}`);
	res.send(`
        <body style="font-family: sans-serif; text-align: center; padding-top: 50px;">
            <h1>Project BalanceWheel</h1>
            <p>Balanced by: <strong>NGINX</strong></p>
            <p>Responding Instance ID: <span style="color: blue; font-size: 1.5em;">${containerId}</span></p>
            <p>Time: ${new Date().toLocaleTimeString()}</p>
        </body>
    `);
});

app.listen(port, "0.0.0.0", () => {
	console.log(`Container ${containerId} is ready.`);
});
