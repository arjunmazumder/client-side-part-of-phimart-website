import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductIems from "./ProductIems";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const Product = () => {

  const [products, setproducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/v1/products")
      .then((res) => setproducts(res.data.results))
      
  }, []);

  return (
    <section className="mx-auto py-16 bg-gray-50">
      <div className="flex justify-between items-center px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-bold">Trending Products</h2>
        <a href="#" className="btn btn-secondary px-6 rounded-full">View All</a>
      </div>
      {/* Products Sliders */}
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
    </section>

  );
};

export default Product;
