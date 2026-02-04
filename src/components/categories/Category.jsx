import { useEffect, useState } from 'react';
import categoriesAPI from "../../services/api-client"
import CategoriesItems from './CategoriesItems';

const Category = () => {
    const [categories, setCategories] = useState([])
    useEffect(() => {
        categoriesAPI.get("/categories").then((res) => setCategories(res.data))

    }, [])
    return (
        <section className='px-12 py-4 max-w-7xl mx-auto'>
            {/* Categories Heading */}

            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold">Browse Categories</h2>
                <a href="#" className="btn btn-secondary px-6 rounded-full">View All</a>
            </div>


             {/* Categories grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {
                    categories.map((category, index) =>(
                        <CategoriesItems key={category.id} index={index} category={category}/>
                    ))
                }
            </div>
            
        </section>
    );
};

export default Category;