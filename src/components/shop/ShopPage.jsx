import { useState } from 'react';
import ProductsList from './ProductsList';
import Pagination from './Pagination';
import useFetchProducts from '../../hooks/useFetchProducts';

const ShopPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const {products, loading, totalPages} = useFetchProducts(currentPage);
    
    return (
        <div>
            <ProductsList products={products} loading={loading}/>
            <Pagination totalPages={totalPages} currentPage={currentPage} handlePageChange={setCurrentPage}/>
        </div>
    );
};

export default ShopPage;