import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import NewsletterSection from '../components/Home/sections/NewsletterSection';
import { BillingForm, OrderSummary } from '../components/Products/Checkout';

const Checkout = () => {
    const [formData, setFormData] = useState({
        country: '',
        firstName: '',
        lastName: '',
        company: '',
        address: '',
        apartment: '',
        city: '',
        state: '',
        zipCode: '',
        email: '',
        phone: '',
        notes: '',
        createAccount: false,
        agreeTerms: false
    });

    const [shippingMethod, setShippingMethod] = useState('flat');
    const [paymentMethod, setPaymentMethod] = useState('bank');

    // Mock order data - in real app, this would come from context/state
    const orderItems = [
        { name: 'Rendering Metallic AI', price: 88.00 },
        { name: '3D Render Robot x 02', price: 188.00 }
    ];
    const subtotal = orderItems.reduce((sum, item) => sum + item.price, 0);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Order submitted:', formData);
        // Handle order submission logic
    };

    return (
        <>
            <Helmet>
                <title>Checkout || Xenocipher - AI-Embedded IoT Security Systems</title>
            </Helmet>

            {/* Page Header Start */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(/assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2>Checkout</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Checkout</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* Page Header End */}

            {/* Checkout Page Start */}
            <section className="checkout-page">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-8 col-lg-6">
                            <BillingForm
                                formData={formData}
                                handleChange={handleChange}
                                handleSubmit={handleSubmit}
                            />
                        </div>

                        <div className="col-xl-4 col-lg-6">
                            <OrderSummary
                                orderItems={orderItems}
                                subtotal={subtotal}
                                shippingMethod={shippingMethod}
                                setShippingMethod={setShippingMethod}
                                paymentMethod={paymentMethod}
                                setPaymentMethod={setPaymentMethod}
                                formData={formData}
                                handleChange={handleChange}
                                handleSubmit={handleSubmit}
                            />
                        </div>
                    </div>
                </div>
            </section>
            {/* Checkout Page End */}

            <NewsletterSection />
        </>
    );
};

export default Checkout;
