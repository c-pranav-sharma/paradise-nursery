import React from 'react';
import { plants } from '../products'; // Your product data
import ProductCard from '../components/ProductCard';
import './ProductListingPage.css'; // For styling

function ProductListingPage() {
  // Get unique categories for filtering
  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
    <div className="product-listing-page">
      <h2>Our Plants</h2>
      {/* You can add filters here later */}
      
      {/* Loop through each category */}
      {categories.map(category => (
        <section key={category} className="category-section">
          <h3>{category}</h3>
          <div className="product-grid">
            {/* Filter plants for the current category and map them */}
            {plants
              .filter(plant => plant.category === category)
              .map(plant => (
                <ProductCard key={plant.id} plant={plant} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductListingPage;