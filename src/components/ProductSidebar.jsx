import React from 'react';
import { Link } from 'react-router-dom';

const ProductSidebar = ({
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    selectedCategory,
    setSelectedCategory,
    selectedRating,
    setSelectedRating,
    categories,
    recentProducts,
    tags
}) => {
    return (
        <div className="product__sidebar">
            <div className="shop-search product__sidebar-single">
                <form onSubmit={(e) => e.preventDefault()}>
                    <input
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit"><i className="fa fa-search"></i></button>
                </form>
            </div>
            <div className="product__price-ranger product__sidebar-single">
                <h3 className="product__sidebar-title">Price</h3>
                <div className="price-ranger">
                    <div className="ranger-min-max-block">
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                            <input
                                type="number"
                                className="min"
                                value={priceRange[0]}
                                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                placeholder="Min"
                                style={{ width: '80px', padding: '5px' }}
                            />
                            <span>-</span>
                            <input
                                type="number"
                                className="max"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                placeholder="Max"
                                style={{ width: '80px', padding: '5px' }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="shop-category product__sidebar-single">
                <h3 className="product__sidebar-title">Categories</h3>
                <ul className="list-unstyled">
                    {categories.map((category, index) => (
                        <li key={index} className={selectedCategory === category ? 'active' : ''}>
                            <a href="#" onClick={(e) => { e.preventDefault(); setSelectedCategory(category); }}>{category}</a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="shop-product-recent-products product__sidebar-single">
                <h3 className="product__sidebar-title">Recent Products</h3>
                <ul className="clearfix list-unstyled">
                    {recentProducts.map((product) => (
                        <li key={product.id}>
                            <div className="img">
                                <img src={product.images.thumbnail} alt={product.name} />
                                <Link to={`/product-details/${product.id}`}><i className="fa fa-link" aria-hidden="true"></i></Link>
                            </div>
                            <div className="content">
                                <div className="title">
                                    <h5><Link to={`/product-details/${product.id}`}>{product.name}</Link></h5>
                                </div>
                                <div className="price">
                                    <p>${product.price.toFixed(2)}</p>
                                </div>
                                <div className="review">
                                    {[...Array(5)].map((_, i) => (
                                        <i key={i} className={`fa fa-star ${i < Math.round(product.rating) ? '' : 'color'}`}></i>
                                    ))}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="shop-product-tags product__sidebar-single">
                <h3 className="product__sidebar-title">Product Tags</h3>
                <div className="shop-product__tags-list">
                    {tags.map((tag, index) => (
                        <a key={index} href="#">{tag}</a>
                    ))}
                </div>
            </div>

            <div className="shop-product-rating product__sidebar-single style">
                <h3 className="product__sidebar-title">Reviews</h3>
                <div className="sidebar-rating-box sidebar-rating-box--style2">
                    <ul className="list-unstyled">
                        {[5, 4, 3, 2, 1].map((rating) => (
                            <li key={rating}>
                                <input
                                    type="radio"
                                    id={`star${rating}`}
                                    name="rating"
                                    checked={selectedRating === rating}
                                    onChange={() => setSelectedRating(rating)}
                                />
                                <label htmlFor={`star${rating}`}>
                                    <i></i>
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={`icon-star ${i < rating ? '' : 'gray'}`}></span>
                                    ))}
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ProductSidebar;
