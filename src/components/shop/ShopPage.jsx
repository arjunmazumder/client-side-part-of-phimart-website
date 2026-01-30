import React, { useEffect, useState } from 'react';
import productAPI from '../../services/apiClient';
import ProductsList from './ProductsList';

const ShopPage = () => {
    const [products, setProducts] = useState([]);
     const [loading, setLoading] = useState(true);

    useEffect(() => {
        productAPI.get("/products")
            .then((res) => setProducts(res.data.results))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);
    return (
        <div>
            <ProductsList products={products} loading={loading}/>
        </div>
    );
};

export default ShopPage;