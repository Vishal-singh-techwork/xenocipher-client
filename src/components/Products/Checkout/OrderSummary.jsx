import React from 'react';
import { Link } from 'react-router-dom';

/**
 * OrderSummary - Order items, shipping options, payment methods, and place order button
 */
const OrderSummary = ({
    orderItems,
    subtotal,
    shippingMethod,
    setShippingMethod,
    paymentMethod,
    setPaymentMethod,
    formData,
    handleChange,
    handleSubmit
}) => {
    const shippingCost = shippingMethod === 'flat' ? 9.00 : 0;
    const total = subtotal + shippingCost;

    return (
        <div className="sidebar-order-summary">
            <div className="title-box">
                <h3>Your Order</h3>
            </div>

            <ul className="sidebar-order-summary__list list-unstyled">
                {orderItems.map((item, index) => (
                    <li key={index}>
                        <div className="left-text">
                            <p>{item.name}</p>
                        </div>
                        <div className="right-text">
                            <p>${item.price.toFixed(2)}</p>
                        </div>
                    </li>
                ))}

                <li>
                    <div className="left-text">
                        <p>Sub total</p>
                    </div>
                    <div className="right-text">
                        <p>${subtotal.toFixed(2)}</p>
                    </div>
                </li>

                <li>
                    <div className="left-text">
                        <p>Shipping</p>
                    </div>
                    <div className="right-text">
                        <ul>
                            <li>
                                <input
                                    type="radio"
                                    id="flat"
                                    name="shipping"
                                    checked={shippingMethod === 'flat'}
                                    onChange={() => setShippingMethod('flat')}
                                />
                                <label htmlFor="flat">
                                    <i></i>
                                    Flat Rate: $9.00
                                </label>
                            </li>
                            <li>
                                <input
                                    type="radio"
                                    id="free"
                                    name="shipping"
                                    checked={shippingMethod === 'free'}
                                    onChange={() => setShippingMethod('free')}
                                />
                                <label htmlFor="free">
                                    <i></i>
                                    Free Shipping
                                </label>
                            </li>
                            <li>
                                <input
                                    type="radio"
                                    id="local"
                                    name="shipping"
                                    checked={shippingMethod === 'local'}
                                    onChange={() => setShippingMethod('local')}
                                />
                                <label htmlFor="local">
                                    <i></i>
                                    Local Pickup
                                </label>
                            </li>
                        </ul>
                    </div>
                </li>

                <li>
                    <div className="left-text">
                        <p>Total</p>
                    </div>
                    <div className="right-text">
                        <p>${total.toFixed(2)}</p>
                    </div>
                </li>
            </ul>

            <div className="sidebar-order-summary__Payment">
                <div className="title-box">
                    <h3>Payment Method</h3>
                </div>

                <div className="checkout__payment">
                    <div
                        className={`checkout__payment__item ${paymentMethod === 'bank' ? 'checkout__payment__item--active' : ''}`}
                        onClick={() => setPaymentMethod('bank')}
                    >
                        <h3 className="checkout__payment__title">Direct bank transfer</h3>
                        <div className="checkout__payment__content">
                            A Direct Bank Transfer is a method of sending money from one
                            bank account to another without using cash, checks, or third-party payment services.
                        </div>
                    </div>
                    <div
                        className={`checkout__payment__item ${paymentMethod === 'paypal' ? 'checkout__payment__item--active' : ''}`}
                        onClick={() => setPaymentMethod('paypal')}
                    >
                        <h3 className="checkout__payment__title">Paypal payment</h3>
                        <div className="checkout__payment__content">
                            PayPal is an online payment system that allows users to send and receive
                            money securely. It supports personal and business transactions.
                        </div>
                    </div>
                    <div
                        className={`checkout__payment__item ${paymentMethod === 'cheque' ? 'checkout__payment__item--active' : ''}`}
                        onClick={() => setPaymentMethod('cheque')}
                    >
                        <h3 className="checkout__payment__title">Cheque Payment</h3>
                        <div className="checkout__payment__content">
                            A cheque payment is a written, dated, and signed document that instructs a
                            bank to pay a specific amount of money from the issuer's account.
                        </div>
                    </div>
                </div>
            </div>

            <div className="sidebar-order-summary__bottom">
                <p className="text1">
                    Your personal data will be used to process your order and support
                    your experience throughout this website as described in our{' '}
                    <Link to="/terms-conditions">privacy policy</Link>
                </p>

                <div className="sidebar-order-summary__checked">
                    <input
                        type="checkbox"
                        name="agreeTerms"
                        id="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                    />
                    <label htmlFor="agreeTerms">
                        <span></span>I have read and agree to the website{' '}
                        <Link to="/terms-conditions">terms and conditions</Link>
                    </label>
                </div>

                <div className="sidebar-order-summary__btn">
                    <button
                        type="submit"
                        className="thm-btn"
                        onClick={handleSubmit}
                        disabled={!formData.agreeTerms}
                    >
                        Place your order <span className="icon-right-arrow"></span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;
