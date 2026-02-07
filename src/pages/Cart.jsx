import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CartTable, CartSidebar } from '../components/Products/Cart';

const Cart = () => {
    const cartItems = [
        {
            id: 1,
            title: "AI Security Camera",
            price: 299.00,
            quantity: 1,
            image: "/assets/images/shop/product-details-1.jpg"
        },
        {
            id: 2,
            title: "IoT Controller Hub",
            price: 149.00,
            quantity: 2,
            image: "/assets/images/shop/product-1-2.jpg"
        }
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <>
            <Helmet>
                <title>Cart || Xenocipher - AI-Embedded IoT Security Systems</title>
            </Helmet>

            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Cart</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li><Link to="/products">Products</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Cart</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Header End */}

            {/* Cart Page Start */}
            <section className="cart-page">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-8">
                            <CartTable items={cartItems} />
                            <div className="cart-page__buttons">
                                <button className="thm-btn">Update Cart</button>
                                <Link to="/products" className="thm-btn">Continue Shopping</Link>
                            </div>
                        </div>
                        <div className="col-xl-4">
                            <CartSidebar subtotal={subtotal} />
                        </div>
                    </div>
                </div>
            </section>
            {/* Cart Page End */}
        </>
    );
};

export default Cart;
