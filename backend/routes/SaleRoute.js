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
        // invoiceNumber	salesDate	paymentMethod	totalAmountPaid	customer_id
        const { invoiceNumber, salesDate, paymentMethod, totalAmountPaid, customer_id, product_id } = req.body;

        if (!invoiceNumber || !salesDate || !paymentMethod || !customer_id || !totalAmountPaid || !product_id) {
            return res.status(404).json({ message: 'fill out missing fields' });
        }

        await connection.query(
            `INSERT INTO Sale(product_id , salesDate, paymentMethod, totalAmountPaid, customer_id, invoiceNumber)
             VALUES(?, ?, ?, ?, ?, ?)
            `, [product_id, salesDate, paymentMethod, totalAmountPaid, customer_id, invoiceNumber]
        );


        return res.status(201).json({ message: 'Added successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/list', isAuthorized, async (req, res) => {
    try {
        const [salesList] = await connection.query(
            `SELECT * FROM Sale s JOIN Customer c ON s.customer_id = c.customerNumber
             JOIN Product p ON s.product_id = p.productCode`
        );

        if (salesList.length === 0) {
            return res.status(200).json({ message: 'List Sales' });
        }

        return res.status(200).json({ message: 'List', list: salesList });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/list/:id', isAuthorized, async (req, res) => {
    try {
        const id = req.params.id;
     
        const [salesList] = await connection.query(
            'SELECT * FROM Sale WHERE id = ?', [id]
        );

        if (salesList.length === 0) {
            return res.status(200).json({ message: 'List Sale' });
        }

        return res.status(200).json({ message: 'List', list: salesList });
        
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.put('/update/:id', isAuthorized, async (req, res) => {
    try {
        const id = req.params.id;

        const { product_id,  invoiceNumber, salesDate, paymentMethod, totalAmountPaid, customer_id } = req.body;
        
        let fields = [];
        let values =[];

        if (product_id) {
            fields.push("product_id = ?")
            values.push(product_id);
        }

        if (invoiceNumber) {
            fields.push("invoiceNumber = ?")
            values.push(invoiceNumber);
        }
        
        if (salesDate) {
            fields.push("salesDate = ?")
            values.push(salesDate);
        }
        
        if (paymentMethod) {
            fields.push("paymentMethod = ?")
            values.push(paymentMethod);
        }

         if (totalAmountPaid) {
            fields.push("totalAmountPaid = ?")
            values.push(totalAmountPaid);
        }
        
        if (customer_id) {
            fields.push("customer_id = ?")
            values.push(customer_id);
        }

        values.push(id);

        const sql =  `UPDATE Sale SET ${fields.join(",")} WHERE id = ?`
        await connection.query(sql, values);

        return res.status(200).json({ message: 'Updated successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.delete('/delete/:id', isAuthorized, async (req, res) => {
    try {
        const id = req.params.id;

        await connection.query(
            `DELETE FROM Sale WHERE id = ?`, [id]
        );

        return res.status(200).json({ message: 'Deleted successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });     
    }
});

router.get('/report/dailly',isAuthorized, async (req, res) => {
    try {
        const [dailly] = await connection.query(
            `SELECT * FROM Sale s JOIN Customer c ON s.customer_id = c.customerNumber
             JOIN Product p ON s.product_id = p.productCode
             WHERE DATE(s.salesDate) = CURDATE()
            `
        );

        if (dailly.length === 0) {
            return res.status(200).json({ message: 'Daily report', report: dailly });
        }

        return res.status(200).json({ message: 'Daily report', report: dailly });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});


router.get('/report/weekly', isAuthorized, async (req, res) => {
    try {
        const [dailly] = await connection.query(
            `SELECT * FROM Sale s JOIN Customer c ON s.customer_id = c.customerNumber
             JOIN Product p ON s.product_id = p.productCode
             WHERE s.salesDate >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            `
        );

        if (dailly.length === 0) {
            return res.status(200).json({ message: 'Weekly report', report: dailly });
        }

        return res.status(200).json({ message: 'Daily report', report: dailly });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});
router.get('/report/monthly', isAuthorized, async (req, res) => {
    try {
        const [dailly] = await connection.query(
            `SELECT * FROM Sale s JOIN Customer c ON s.customer_id = c.customerNumber
             JOIN Product p ON s.product_id = p.productCode
             WHERE MONTH(s.salesDate) = MONTH(CURDATE())
             AND YEAR(s.salesDate) = YEAR(CURDATE())
             `
        );

        if (dailly.length === 0) {
            return res.status(200).json({ message: 'Monthly report', report: dailly });
        }

        return res.status(200).json({ message: 'Daily report', report: dailly });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

router.get('/report/totals',isAuthorized , async (req, res) => {
    try {
        const [totalProduct] = await connection.query(
            `SELECT COUNT(*) AS totalProduct FROM Product`
        );

        const [totalSoldProducts] = await connection.query(
            `SELECT SUM(quantitySold) AS totalSold FROM Product`
        );
        const [totalRevenue] = await connection.query(
            `SELECT SUM(totalAmountPaid) AS totalAmounts FROM Sale`
        );

        return res.status(200).json({ 
          totals: { 
             product: totalProduct[0].totalProduct || 0,
             soldProduct: totalSoldProducts[0].totalSold || 0,
             totalRevenue: totalRevenue[0].totalAmounts || 0
             }
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});
export default router;