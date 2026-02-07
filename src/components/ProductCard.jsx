import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const displayPrice = product.originalPrice ? (
        <>
            <del>${product.originalPrice.toFixed(2)}</del> ${product.price.toFixed(2)}
        </>
    ) : (
        `$${product.price.toFixed(2)}`
    );

    return (
        <div className="single-product-style1">
            <div className="single-product-style1__img">
                <img src={product.images.thumbnail} alt={product.name} />
                <img src={product.images.hover} alt={product.name} />

                {/* Badge Overlay */}
                {product.badge && (
                    <ul className="single-product-style1__overlay">
                        <li><p>{product.badge}</p></li>
                    </ul>
                )}

                {/* Action Icons */}
                <ul className="single-product-style1__info">
                    <li>
                        <a href="#" title="Add to Wishlist" onClick={(e) => e.preventDefault()}>
                            <i className="fa fa-regular fa-heart"></i>
                        </a>
                    </li>
                    <li>
                        <Link to="/cart" title="Add to cart">
                            <i className="fa fa-solid fa-cart-plus"></i>
                        </Link>
                    </li>
                    <li>
                        <Link to={`/product-details/${product.id}`} title="Quick View">
                            <i className="fa fa-regular fa-eye"></i>
                        </Link>
                    </li>
                    <li>
                        <a href="#" title="Compare" onClick={(e) => e.preventDefault()}>
                            <i className="fa fa-solid fa-repeat"></i>
                        </a>
                    </li>
                </ul>
            </div>

            <div className="single-product-style1__content">
                <div className="single-product-style1__content-left">
                    <h4>
                        <Link to={`/product-details/${product.id}`}>{product.name}</Link>
                    </h4>
                    <p>{displayPrice}</p>
                </div>
                <div className="single-product-style1__content-right">
                    <div className="single-product-style1__review">
                        <i className="fa fa-star"></i>
                        <p>{product.rating}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
