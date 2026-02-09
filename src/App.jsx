import { BrowserRouter ,Routes,Route} from 'react-router-dom';
import './App.css';
 import Customers from './pages/Customer';
import Products from './pages/Product';
import Discounts from './pages/Discount';
import Taxations from './pages/Taxation';
import Login from './pages/Login';
import Order from './pages/Order';


function App() {
 

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login />}/>
      <Route path='/orders' element={<Order />}/>
      <Route path='/' element={<Customers />}/>
      <Route path='/customers' element={<Customers />}/>
      <Route path='/products' element={<Products/>}/>
       <Route path='/discounts' element={<Discounts/>}/>
        <Route path='/taxations' element={<Taxations/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
