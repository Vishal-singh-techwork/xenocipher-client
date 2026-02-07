import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { productsData } from '../data/productsData';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import { WishlistTable, SocialShare } from '../components/Products/Wishlist';

const Wishlist = () => {
    // Mock wishlist data - in real app, this would come from context/state
    const [wishlistItems, setWishlistItems] = useState(productsData.slice(0, 4));

    const handleRemoveItem = (productId) => {
        setWishlistItems(prev => prev.filter(item => item.id !== productId));
    };

    const handleAddToCart = (productId) => {
        console.log('Added to cart:', productId);
        // Handle add to cart logic
    };

    return (
        <>
            <Helmet>
                <title>Wishlist || Xenocipher - AI-Embedded IoT Security Systems</title>
            </Helmet>

            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Wishlist</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Wishlist</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Header End */}

            {/* Wishlist Page Start */}
            <section className="wishlist-page">
                <div className="container">
                    {wishlistItems.length === 0 ? (
                        <div className="empty-wishlist" style={{ textAlign: 'center', padding: '60px 0' }}>
                            <h3>Your wishlist is empty</h3>
                            <p>Browse our products and add items to your wishlist</p>
                            <Link to="/products" className="thm-btn" style={{ marginTop: '20px', display: 'inline-block' }}>
                                Browse Products <span className="icon-right-arrow"></span>
                            </Link>
                        </div>
                    ) : (
                        <>
                            <WishlistTable
                                items={wishlistItems}
                                onRemoveItem={handleRemoveItem}
                                onAddToCart={handleAddToCart}
                            />
                            <SocialShare />
                        </>
                    )}
                </div>
            </section>
            {/* Wishlist Page End */}

            <NewsletterSection />
        </>
    );
};

export default Wishlist;
