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
        // productName, quantitySold, unitPrice, customer_id
        const { productName, quantitySold, unitPrice, customer_id } = req.body;

        if (!productName || !quantitySold || !unitPrice || !customer_id) {
            return res.status(404).json({ message: 'fill out missing fields' });
        }

        await connection.query(
            `INSERT INTO Product(productName, quantitySold, unitPrice, customer_id)
            VALUES(?, ?, ?, ?)
            `, [productName, quantitySold, unitPrice, customer_id]
        );


        return res.status(201).json({ message: 'Added successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/list', isAuthorized, async (req, res) => {
    try {
        const [productList] = await connection.query(
            'SELECT * FROM Product p JOIN Customer c ON p.customer_id = c.customerNumber'
        );

        if (productList.length === 0) {
            return res.status(200).json({ message: 'List Product' });
        }

        return res.status(200).json({ message: 'List', list: productList });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/list/:productCode',isAuthorized, async (req, res) => {
    try {
        const productCode = req.params.productCode;
     
        const [productList] = await connection.query(
            'SELECT * FROM Product WHERE productCode = ?', [productCode]
        );

        if (productList.length === 0) {
            return res.status(200).json({ message: 'List Product' });
        }

        return res.status(200).json({ message: 'List', list: productList });
        
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.put('/update/:productCode',isAuthorized, async (req, res) => {
    try {
        const productCode = req.params.productCode;

        const { productName, quantitySold, unitPrice, customer_id } = req.body;
        
        let fields = [];
        let values =[];

        if (productName) {
            fields.push("productName = ?")
            values.push(productName);
        }
        
        if (quantitySold) {
            fields.push("quantitySold = ?")
            values.push(quantitySold);
        }
        
        if (unitPrice) {
            fields.push("unitPrice = ?")
            values.push(unitPrice);
        }
        
        if (customer_id) {
            fields.push("customer_id = ?")
            values.push(customer_id);
        }

        values.push(productCode);

        const sql =  `UPDATE Product SET ${fields.join(",")} WHERE productCode = ?`
        await connection.query(sql, values);

        return res.status(200).json({ message: 'Updated successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.delete('/delete/:productCode', isAuthorized, async (req, res) => {
    try {
        const productCode = req.params.productCode;

        await connection.query(
            `DELETE FROM Product WHERE productCode = ?`, [productCode]
        );

        return res.status(200).json({ message: 'Deleted successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

export default router;