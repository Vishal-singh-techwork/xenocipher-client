import React from 'react';
import { Link } from 'react-router-dom';

/**
 * CartSidebar - Cart totals, coupon code, and checkout button
 */
const CartSidebar = ({ subtotal, shipping = 20.00 }) => {
    const total = subtotal + shipping;

    return (
        <div className="cart-page__right">
            <div className="cart-page__sidebar">
                <div className="cart-page__shipping">
                    <h3 className="cart-page__shipping-title">Cart Totals</h3>
                    <ul className="cart-total list-unstyled">
                        <li>
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </li>
                        <li>
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                        </li>
                        <li>
                            <span>Total</span>
                            <span className="cart-total-amount">${total.toFixed(2)}</span>
                        </li>
                    </ul>
                </div>
                <div className="cart-page__btn-box">
                    <Link to="/checkout" className="thm-btn">Proceed to Checkout</Link>
                </div>
                <div className="cart-page__coupon-code">
                    <h3 className="cart-page__coupon-code-title">Apply Coupon</h3>
                    <div className="cart-page__coupon-code-form">
                        <input type="text" placeholder="Coupon Code" />
                        <button className="thm-btn">Apply</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartSidebar;
