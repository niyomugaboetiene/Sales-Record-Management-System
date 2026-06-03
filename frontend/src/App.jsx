import AddCustomer from "./components/AddCustomer"
import AddProduct from "./components/AddProduct"
import AddSales from "./components/AddSales"
import SalesList from "./components/SalesList"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import UpdateSales from "./components/UpdateSales"
import Report from "./components/Report"
import WeeklyReport from "./components/WeeklyReport"
import MonthlyReport from "./components/MonthlyReport"
import Login from "./components/Login"
import Register from "./components/Register"
import NavBar from "./components/Nav"

import Footer from "./components/Fooyer"
import ProductList from "./components/ProductList"
import UpdateProduct from "./components/UpdateProduct"

import CustomerList from "./components/CustomerList"
import UpdateCustomer from "./components/UpdateCustomer"

function App() {

  return (
     <BrowserRouter>
     <NavBar />
        <Routes>
          <Route path="/sales/list" element={<SalesList />}/>
          <Route path="/sales/add" element={<AddSales />}/>
          <Route path="/sales/update/:id" element={<UpdateSales />}/>

          <Route path="/sales/report" element={<Report />}/>
          <Route path='/sales/report/weekly' element={<WeeklyReport />}/>
          <Route path='/sales/report/monthly' element={<MonthlyReport />}/>

          <Route path="/product/add" element={<AddProduct />}/>
          <Route path="/customer/add" element={<AddCustomer />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/' element={<Login />}/>
          <Route path='/register' element={<Register />}/>

          <Route path="/product/list" element={<ProductList />}/>
          <Route path="/product/update/:productCode" element={<UpdateProduct />}/>

          <Route path="/customer/list" element={<CustomerList /> }/>
          <Route path="/customer/update/:customerNumber" element={<UpdateCustomer /> }/>
        </Routes>
        <Footer />
     </BrowserRouter>
  )
}

export default App
