import React from 'react';

/**
 * ProductTabs - Description, Additional Info, and Reviews tabs
 */
const ProductTabs = ({ product }) => {
    if (!product) return null;

    return (
        <section className="product-description">
            <div className="container">
                <div className="product-details__description">
                    <div className="product-details__main-tab-box tabs-box">
                        <ul className="tab-buttons clearfix list-unstyled">
                            <li data-tab="#description" className="tab-btn active-btn"><span>Description</span></li>
                            <li data-tab="#additional-information" className="tab-btn"><span>Details Product</span></li>
                            <li data-tab="#reviews" className="tab-btn"><span>Reviews (1)</span></li>
                        </ul>
                        <div className="tabs-content">
                            {/* Description Tab */}
                            <div className="tab active-tab" id="description">
                                <div className="product-details__tab-content-inner">
                                    <div className="product-details__description-content">
                                        <p className="product-details__description-text-1">{product.fullDescription}</p>
                                        <div className="product-description__list">
                                            <ul className="list-unstyled">
                                                {product.features?.map((feature, index) => (
                                                    <li key={index}><p><span className="icon-right-arrow"></span> {feature}</p></li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Info Tab */}
                            <div className="tab" id="additional-information">
                                <div className="product-details__tab-content-inner">
                                    <div className="product-details__additional-information-content">
                                        <table className="additional-info-table">
                                            <tbody>
                                                <tr>
                                                    <th>Product Name</th>
                                                    <td>{product.name}</td>
                                                </tr>
                                                <tr>
                                                    <th>Category</th>
                                                    <td>{product.category}</td>
                                                </tr>
                                                <tr>
                                                    <th>Reference Code</th>
                                                    <td>{product.refCode}</td>
                                                </tr>
                                                <tr>
                                                    <th>Rating</th>
                                                    <td>{product.rating} / 5.0 ({product.reviewsCount} reviews)</td>
                                                </tr>
                                                <tr>
                                                    <th>Availability</th>
                                                    <td>{product.inStock ? 'In Stock' : 'Out of Stock'}</td>
                                                </tr>
                                                <tr>
                                                    <th>Tags</th>
                                                    <td>
                                                        <span className="tag-badge">{product.category}</span>
                                                        {product.isNew && <span className="tag-badge">New</span>}
                                                        {product.sizes?.length > 0 && <span className="tag-badge">Sizes: {product.sizes.join(', ')}</span>}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>

                            {/* Reviews Tab */}
                            <div className="tab" id="reviews">
                                <div className="product-details__tab-content-inner">
                                    <div className="review-one">
                                        <div className="comments-area">
                                            <div className="review-one__title"><h3>2 Reviews</h3></div>
                                            <div className="comment-box">
                                                <div className="comment">
                                                    <div className="author-thumb">
                                                        <figure className="thumb"><img src="/assets/images/shop/review-1-1.jpg" alt="" /></figure>
                                                    </div>
                                                    <div className="review-one__content">
                                                        <div className="review-one__content-top">
                                                            <div className="info"><h2>Kevin martin <span>20 Oct, 2022 . 4:00 pm</span></h2></div>
                                                            <div className="reply-btn">
                                                                <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                                                            </div>
                                                        </div>
                                                        <div className="review-one__content-bottom">
                                                            <p>Lorem ipsum dolor sit amet, cibo mundi ea duo, vim exerci phaedrum. There are many variations of passages of Lorem Ipsum available, but the majority have alteration in some injected or words which don't look even slightly believable.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="review-form-one">
                                        <div className="review-form-one__inner">
                                            <h3 className="review-form-one__title">Add a review</h3>
                                            <div className="review-form-one__rate-box">
                                                <p className="review-form-one__rate-text">Rate this product?</p>
                                                <div className="review-form-one__rate">
                                                    <i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i>
                                                </div>
                                            </div>
                                            <form action="#" className="review-form-one__form contact-form-validated">
                                                <div className="row">
                                                    <div className="col-xl-12">
                                                        <div className="review-form-one__input-box text-message-box">
                                                            <textarea name="message" placeholder="Write a comment"></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-xl-6 col-lg-6">
                                                        <div className="review-form-one__input-box">
                                                            <input type="text" placeholder="Your name" name="name" />
                                                        </div>
                                                    </div>
                                                    <div className="col-xl-6 col-lg-6">
                                                        <div className="review-form-one__input-box">
                                                            <input type="email" placeholder="Email address" name="email" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-xl-12">
                                                        <button type="submit" className="thm-btn review-form-one__btn">Submit a review <span className="icon-right-arrow"></span></button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductTabs;
