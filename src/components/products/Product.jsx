import React, { useEffect, useState } from "react";
import ProductIems from "./ProductIems";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ErrorAlert from "../ErrorAlert";
import productsAPI from "../../services/apiClient";

const Product = () => {

  const [products, setproducts] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("")

  useEffect(() => {
    setLoading(true);
    productsAPI
      .get("/products/")
      .then((res) => setproducts(res.data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))      
  }, []);

  return (
    <section className="bg-gray-50">
      <div className='px-12 py-4 max-w-7xl mx-auto'>
        <div className="flex justify-between items-center px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold">Trending Products</h2>
          <a href="#" className="btn btn-secondary px-6 rounded-full">View All</a>
        </div>

        {/* Spinnner */}
        {
          isLoading && (
            <div className="flex justify-between items-center px-4 md:8 mb-4">
              <span className="loading loading-spinner text-secondary"></span>
            </div>
          )
        }

        {/* Error Alert */}
        {
          error && <ErrorAlert error={error} />
        }
        
        {/* Products Sliders */}
        {
          !isLoading && !error && products.length>0 && (
            <Swiper
              modules={[Navigation]}
              spaceBetween={10}
              slidesPerView={1}
              breakpoints={{
              640: {slidesPerView: 2},
              1024: {slidesPerView: 3},
              }}
              navigation
              className="mt-4 px-4 container"
            >
              {
                products.map((product) => (
                  <SwiperSlide key={product.id} className="flex justify-center">
                    <ProductIems key={product.id} product={product}></ProductIems>
                  </SwiperSlide>
                ))
              }
            </Swiper>
          )
        }
        {
          !isLoading && !error && products.length ==0 && (
            <p className="text-center text-gray-500 mt-8">No Products Available</p>
          )
        }
      </div>
    </section>

  );
};

export default Product;
