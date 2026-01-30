import ProductIems from "../products/ProductIems"

const ProductsList = ({products, loading}) => {
    if(loading) return(
        <div className="flex justify-center items-center py-10 md:8 mb-4 min-h-screen">
            <span className="loading loading-spinner text-secondary"></span>
        </div>
    )
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
                products.map(product => (
                    <ProductIems product={product} key={product.id} />
                ))
            }
            
        </div>
    );
};

export default ProductsList;