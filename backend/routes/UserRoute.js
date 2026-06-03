import connection from "../config/db.js";
import express from "express";
import bcrypt from "bcrypt";

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'FIll out missing fields' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        await connection.query(
            `INSERT INTO user(username, password) VALUES(?, ?)`, [username, hashedPassword]
        );

        return res.status(201).json({ message: 'User added successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});


router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'FIll out missing fields' });
        }

        const [isNameExist] = await connection.query(
            `SELECT * FROM user WHERE username = ?`, [username]
        );

        if (isNameExist.length === 0){
            return res.status(404).json({ message: 'User name is not valid' });
        }

        const hashedPassword = isNameExist[0].password;

        const isPasswordTrue = await bcrypt.compare(password, hashedPassword);

        if (!isPasswordTrue) {
            return res.status(401).json({ message: 'Incorect password' });
        }

        req.session.user = {
            username: isNameExist[0].username,
        }

        return res.status(200).json({ message: 'Logged in successfully', user: req.session.user });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server errro' });
    }
});

router.post('/logout', async (req, res) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json({ message: 'Failec to log out' });
            }
           return res.status(200).json({ message: 'Logged out successfully' });
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});
export default router;