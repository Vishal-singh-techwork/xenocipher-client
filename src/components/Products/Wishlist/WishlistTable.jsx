import React from 'react';
import { Link } from 'react-router-dom';

/**
 * WishlistTable - Table of wishlist items
 */
const WishlistTable = ({ items, onRemoveItem, onAddToCart }) => {
    return (
        <div className="table-responsive">
            <table className="table wishlist-table">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Unit Price</th>
                        <th>Stock Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((product) => (
                        <tr key={product.id}>
                            <td>
                                <div className="product-box">
                                    <div className="cross-icon">
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onRemoveItem(product.id);
                                            }}
                                        >
                                            <i className="fas fa-times"></i>
                                        </a>
                                    </div>
                                    <div className="img-box">
                                        <img src={product.images.thumbnail} alt={product.name} />
                                    </div>
                                    <h3>
                                        <Link to={`/product-details/${product.id}`}>
                                            {product.name}
                                        </Link>
                                    </h3>
                                </div>
                            </td>
                            <td>${product.price.toFixed(2)}</td>
                            <td>{product.inStock !== false ? 'In Stock' : 'Out of Stock'}</td>
                            <td>
                                <div className="product-select">
                                    <Link
                                        to="/cart"
                                        className="thm-btn"
                                        onClick={() => onAddToCart(product.id)}
                                    >
                                        Add to Cart<span className="icon-right-arrow"></span>
                                    </Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default WishlistTable;
