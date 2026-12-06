import express from 'express';
import path from 'path';

import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"));
});

app.get('/', (req, res) => {
    res.send('Hello from the Selenium Testing Backend!');
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (email === "test@test.com" && password === "123456") {
        return res.json({ success: true });
    }

    res.status(401).json({ success: false });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});