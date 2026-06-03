import connection from "../config/db.js";
import express from "express";

const router = express.Router();

function isAuthorized (req, res, next) {
    try {
        if (!req.session.user) {
            return res.status(401).json({ message: 'Login first' });
        }

        next();
    } catch (err) {
        console.error(err);
    }
}

router.post('/addNew', isAuthorized, async (req, res) => {
    try {
        // customerNumber, firstName, lastName, telephone, address
        const { firstName, lastName, telephone, address } = req.body;

        if (!firstName || !lastName || !telephone || !address) {
            return res.status(404).json({ message: 'fill out missing fields' });
        }

        await connection.query(
            `INSERT INTO Customer(firstName, lastName, telephone, address)
            VALUES(?, ?, ?, ?)
            `, [firstName, lastName, telephone, address]
        );


        return res.status(201).json({ message: 'Added successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/list', isAuthorized, async (req, res) => {
    try {
        const [customerList] = await connection.query(
            'SELECT * FROM Customer'
        );

        if (customerList.length === 0) {
            return res.status(200).json({ message: 'List Customer' });
        }

        return res.status(200).json({ message: 'List', list: customerList });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/list/:customerNumber', isAuthorized, async (req, res) => {
    try {
        const customerNumber = req.params.customerNumber;
     
        const [customerList] = await connection.query(
            'SELECT * FROM Customer WHERE customerNumber = ?', [customerNumber]
        );

        if (customerList.length === 0) {
            return res.status(200).json({ message: 'List Customer' });
        }

        return res.status(200).json({ message: 'List', list: customerList });
        
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.put('/update/:customerNumber', isAuthorized, async (req, res) => {
    try {
        const customerNumber = req.params.customerNumber;

        const { firstName, lastName, telephone, address } = req.body;    
        
        let fields = [];
        let values =[];

        if (firstName) {
            fields.push("firstName = ?")
            values.push(firstName);
        }
        
        if (lastName) {
            fields.push("lastName = ?")
            values.push(lastName);
        }
        
        if (telephone) {
            fields.push("telephone = ?")
            values.push(telephone);
        }
        
        if (address) {
            fields.push("address = ?")
            values.push(address);
        }

        values.push(customerNumber);

        const sql =  `UPDATE Customer SET ${fields.join(",")} WHERE customerNumber = ?`
        await connection.query(sql, values);

        return res.status(200).json({ message: 'Updated successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.delete('/delete/:customerNumber', isAuthorized, async (req, res) => {
    try {
        const id = req.params.customerNumber;

        await connection.query(
            `DELETE FROM Customer WHERE customerNumber = ?`, [id]
        );

        return res.status(200).json({ message: 'Deleted successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

export default router;