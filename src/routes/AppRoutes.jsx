
import { Routes, Route } from 'react-router';
import Home from '../pages/Home/Home';
import About from '../pages/About';
import MainLayout from '../layouts/MainLayout';
import Product from '../components/products/Product';
import Shop from '../pages/Shop';
const AppRoutes = () => {
    return (
        <Routes>
          
            <Route element={<MainLayout />}>
                <Route path='/' element={<Home />}></Route>      
                <Route path='about' element={<About />}></Route>
                <Route path='shop' element={ <Shop /> }></Route>

            </Route>


        </Routes>
    );
};

export default AppRoutes;