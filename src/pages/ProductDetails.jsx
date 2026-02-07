import React, { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { reinitializeSwiper, reinitializeCarousels, initializeTabs, initializeQuantityControls, cleanupTheme } from '../utils/themeHelpers';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import { getProductById, getRelatedProducts } from '../data/productsData';
import { ProductGallery, ProductInfo, ProductTabs, RelatedProducts } from '../components/Products/ProductDetails';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = getProductById(id);
    const relatedProducts = product ? getRelatedProducts(product.id) : [];

    useEffect(() => {
        // Redirect if product not found
        if (!product) {
            navigate('/products');
            return;
        }

        reinitializeSwiper();
        reinitializeCarousels();
        initializeTabs();
        initializeQuantityControls();

        // Trigger WOW.js initializations if available globally
        if (window.WOW) {
            new window.WOW().init();
        }

        return () => {
            cleanupTheme();
        };
    }, [id, product, navigate]);

    return (
        <>
            <Helmet>
                <title>{product?.name || 'Product Details'} || Xenocipher - AI-Embedded IoT Security Systems</title>
            </Helmet>

            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>{product?.name || 'Product Details'}</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li><Link to="/products">Products</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>{product?.name}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Header End */}

            {/* Product Details Start */}
            <section className="product-details">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-xl-6">
                            <ProductGallery product={product} />
                        </div>
                        <div className="col-lg-6 col-xl-6">
                            <ProductInfo product={product} />
                        </div>
                    </div>
                </div>
            </section>
            {/* Product Details End */}

            {/* Product Description Tabs */}
            <ProductTabs product={product} />

            {/* Related Products */}
            <RelatedProducts products={relatedProducts} />

            <NewsletterSection />
        </>
    );
};

export default ProductDetails;
