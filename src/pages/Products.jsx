import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { reinitializeCarousels, cleanupTheme, initializeTabs } from '../utils/themeHelpers';
import { productsData } from '../data/productsData';
import ProductCard from '../components/ProductCard';
import ProductSidebar from '../components/ProductSidebar';
import NewsletterSection from '../components/Home/sections/NewsletterSection';

const Products = () => {
    const [viewType, setViewType] = useState('grid'); // 'grid' or 'list'
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6; // Adjust as needed
    const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-asc', 'price-desc', 'rating'

    // Sidebar State
    const [searchQuery, setSearchQuery] = useState('');
    const [priceRange, setPriceRange] = useState([0, 100]); // Mock range
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedRating, setSelectedRating] = useState(null);

    // Derived Data
    const categories = useMemo(() => ['All', ...new Set(productsData.map(p => p.category))], []);
    const recentProducts = useMemo(() => productsData.slice(0, 3), []);
    // Static tags for now as per HTML
    const tags = ['Development', 'Innovation', 'Analytics', 'Marketing', 'Technology'];

    // Filtering & Sorting Logic
    const processedProducts = useMemo(() => {
        let result = productsData.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
            const matchesCategory = selectedCategory && selectedCategory !== 'All' ? product.category === selectedCategory : true;
            // const matchesRating = selectedRating ? Math.round(product.rating) === selectedRating : true; // Exact match or >= logic

            return matchesSearch && matchesCategory && matchesPrice;
        });

        // Sorting
        if (sortBy === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }
        // 'popular' could be default order or specific logic

        return result;
    }, [searchQuery, selectedCategory, productsData, sortBy]);

    // Pagination Logic
    const totalPages = Math.ceil(processedProducts.length / itemsPerPage);
    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return processedProducts.slice(startIndex, startIndex + itemsPerPage);
    }, [processedProducts, currentPage]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        reinitializeCarousels();
        initializeTabs();
        return () => cleanupTheme();
    }, [viewType, paginatedProducts]); // Re-init on data/view change

    return (
        <>
            <Helmet>
                <title>Products || Xenocipher - AI-Embedded IoT Security Systems</title>
            </Helmet>

            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Products</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Products</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Header End */}

            {/* Product Start */}
            <section className="product">
                <div className="container">
                    <div className="row">
                        {/* Main Product Area */}
                        <div className="col-xl-9 col-lg-12">
                            <div className="product__items">
                                {/* Showing Result & Sort Bar */}
                                <div className="row">
                                    <div className="col-xl-12">
                                        <div className="product__showing-result">
                                            <div className="product__showing-text-box">
                                                <p className="product__showing-text">
                                                    Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, processedProducts.length)} of {processedProducts.length} results
                                                </p>
                                            </div>
                                            <div className="product__showing-sort">
                                                <div className="select-box">
                                                    <select
                                                        className="wide"
                                                        value={sortBy}
                                                        onChange={(e) => setSortBy(e.target.value)}
                                                    >
                                                        <option value="popular">Sort by popular</option>
                                                        <option value="price-asc">Price: Low to High</option>
                                                        <option value="price-desc">Price: High to Low</option>
                                                        <option value="rating">Sort by Ratings</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Showing Result & Sort Bar End */}

                                {/* Product All Tabs */}
                                <div className="product__all">
                                    <div className="product__all-tab">
                                        <div className="product__all-tab-button">
                                            <ul className="tabs-button-box clearfix">
                                                <li
                                                    data-tab="#grid"
                                                    className={`tab-btn-item ${viewType === 'grid' ? 'active-btn-item' : ''}`}
                                                    onClick={() => setViewType('grid')}
                                                >
                                                    <div className="product__all-tab-button-icon one">
                                                        <i className="fa fa-solid fa-bars"></i>
                                                    </div>
                                                </li>
                                                <li
                                                    data-tab="#list"
                                                    className={`tab-btn-item ${viewType === 'list' ? 'active-btn-item' : ''}`}
                                                    onClick={() => setViewType('list')}
                                                >
                                                    <div className="product__all-tab-button-icon">
                                                        <i className="fa fa-solid fa-list-ul"></i>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>

                                        {/* Tabs Content Box */}
                                        <div className="tabs-content-box">
                                            {/* Grid View Tab */}
                                            <div
                                                className={`tab-content-box-item ${viewType === 'grid' ? 'tab-content-box-item-active' : ''}`}
                                                id="grid"
                                                style={{ display: viewType === 'grid' ? 'block' : 'none' }}
                                            >
                                                <div className="product__all-tab-content-box-item">
                                                    <div className="product__all-tab-single">
                                                        <div className="row">
                                                            {paginatedProducts.map(product => (
                                                                <div key={product.id} className="col-xl-4 col-lg-6 col-md-6">
                                                                    <ProductCard product={product} />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Grid View Tab End */}

                                            {/* List View Tab */}
                                            <div
                                                className={`tab-content-box-item ${viewType === 'list' ? 'tab-content-box-item-active' : ''}`}
                                                id="list"
                                                style={{ display: viewType === 'list' ? 'block' : 'none' }}
                                            >
                                                <div className="product__all-tab-content-box-item">
                                                    <div className="product__all-tab-single">
                                                        <div className="row">
                                                            {paginatedProducts.map(product => (
                                                                <div key={product.id} className="col-xl-6 col-lg-6">
                                                                    {/* List View Product Card */}
                                                                    <div className="single-product-style2">
                                                                        <div className="row">
                                                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                                                <div className="single-product-style2__img">
                                                                                    <img src={product.images.thumbnail} alt={product.name} />
                                                                                    <img src={product.images.hover} alt={product.name} />
                                                                                    {product.badge && (
                                                                                        <ul className="single-product-style1__overlay">
                                                                                            <li><p>{product.badge}</p></li>
                                                                                        </ul>
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-xl-6 col-lg-6 col-md-6">
                                                                                <div className="single-product-style2__content">
                                                                                    <div className="single-product-style2__review">
                                                                                        {[...Array(5)].map((_, i) => (
                                                                                            <i key={i} className="fa fa-star"></i>
                                                                                        ))}
                                                                                    </div>
                                                                                    <div className="single-product-style2__text">
                                                                                        <h4>
                                                                                            <Link to={`/product-details/${product.id}`}>
                                                                                                {product.name}
                                                                                            </Link>
                                                                                        </h4>
                                                                                        <p>
                                                                                            {product.originalPrice ? (
                                                                                                <>
                                                                                                    <del>${product.originalPrice.toFixed(2)}</del>
                                                                                                    ${product.price.toFixed(2)}
                                                                                                </>
                                                                                            ) : (
                                                                                                `$${product.price.toFixed(2)}`
                                                                                            )}
                                                                                        </p>
                                                                                    </div>
                                                                                    <ul className="single-product-style2__info">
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
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* List View Tab End */}
                                        </div>
                                        {/* Tabs Content Box End */}

                                        {/* Pagination */}
                                        {totalPages > 1 && (
                                            <ul className="styled-pagination text-center clearfix list-unstyled">
                                                <li className={`arrow prev ${currentPage === 1 ? 'disabled' : ''}`}>
                                                    <a href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }}>
                                                        <span className="icon-left-arrow"></span>
                                                    </a>
                                                </li>
                                                {[...Array(totalPages)].map((_, i) => (
                                                    <li key={i} className={currentPage === i + 1 ? 'active' : ''}>
                                                        <a href="#" onClick={(e) => { e.preventDefault(); handlePageChange(i + 1); }}>{i + 1}</a>
                                                    </li>
                                                ))}
                                                <li className={`arrow next ${currentPage === totalPages ? 'disabled' : ''}`}>
                                                    <a href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }}>
                                                        <span className="icon-right-arrow"></span>
                                                    </a>
                                                </li>
                                            </ul>
                                        )}
                                        {/* Pagination End */}

                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="col-xl-3 col-lg-12">
                            <ProductSidebar
                                searchQuery={searchQuery}
                                setSearchQuery={setSearchQuery}
                                priceRange={priceRange}
                                setPriceRange={setPriceRange}
                                selectedCategory={selectedCategory}
                                setSelectedCategory={setSelectedCategory}
                                selectedRating={selectedRating}
                                setSelectedRating={setSelectedRating}
                                categories={categories}
                                recentProducts={recentProducts}
                                tags={tags}
                            />
                        </div>
                    </div>
                </div>

            </section>
            {/* Product End */}

            <NewsletterSection />
        </>
    );
};

export default Products;
