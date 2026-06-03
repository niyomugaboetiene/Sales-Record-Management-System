import express from "express";
import cors from "cors";
import CustomerRouter from "./routes/CustomerRoute.js";
import ProductRoute from "./routes/ProductRoute.js";
import Sale from "./routes/SaleRoute.js";
import UserAuth from "./routes/UserRoute.js";
import session from "express-session";

const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(session({
    secret: 'my-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { httpOnly: true }
}));

app.use('/customer', CustomerRouter);
app.use('/product', ProductRoute);
app.use('/sale', Sale);
app.use('/auth', UserAuth);


app.listen(5000, () => {
    console.log('http://localhost:5000');
})