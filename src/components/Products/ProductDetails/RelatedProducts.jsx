import React from 'react';
import ProductCard from '../../ProductCard';

/**
 * RelatedProducts - Carousel of related products
 */
const RelatedProducts = ({ products }) => {
    if (!products || products.length === 0) return null;

    return (
        <section className="related-products">
            <div className="container">
                <div className="related-products__title">
                    <h3>Related Products</h3>
                    <p>Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
                </div>
                <div className="row">
                    <div className="related-products__carousel owl-carousel owl-theme owl-dot-style1">
                        {products.map(product => (
                            <div key={product.id} className="item">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RelatedProducts;
