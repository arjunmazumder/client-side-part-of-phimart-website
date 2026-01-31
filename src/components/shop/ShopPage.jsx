import React, { useEffect, useState } from 'react';
import productAPI from '../../services/apiClient';
import ProductsList from './ProductsList';
import Pagination from './Pagination';

const ShopPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    
    // const fetchProducts = () =>{
    //     productAPI.get("/products")
    //         .then((res) => {
    //             setProducts(res.data.results);
    //             setTotalPages(Math.ceil(res.data.count / res.data.results.length));
    //         })
    //         .catch((err) => console.error(err))
    //         .finally(() => setLoading(false));

    // }

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await productAPI.get(`/products/?page=${currentPage}`);
            const data = await response.data;
            setProducts(data.results);
            setTotalPages(Math.ceil(data.count / data.results.length));

        }catch(error){
            console.log(error);
        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [currentPage]);
    return (
        <div>
            <ProductsList products={products} loading={loading}/>
            <Pagination totalPages={totalPages} currentPage={currentPage} handlePageChange={setCurrentPage}/>
        </div>
    );
};

export default ShopPage;