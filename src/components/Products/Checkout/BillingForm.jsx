import React from 'react';
import { Link } from 'react-router-dom';

/**
 * BillingForm - Checkout billing details form
 */
const BillingForm = ({ formData, handleChange, handleSubmit }) => {
    return (
        <div className="billing_details">
            <div className="billing_title">
                <p>Returning Customer? <Link to="/login">Click here to Login</Link></p>
                <h2>Billing details</h2>
            </div>
            <form className="billing_details_form" onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-xl-12">
                        <div className="billing_input_box">
                            <div className="select-box">
                                <select
                                    className="wide"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                >
                                    <option value="">Select a country</option>
                                    <option value="canada">Canada</option>
                                    <option value="england">England</option>
                                    <option value="australia">Australia</option>
                                    <option value="usa">USA</option>
                                    <option value="india">India</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row bs-gutter-x-20">
                    <div className="col-xl-6">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="First name"
                                required
                            />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Last name"
                                required
                            />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-xl-12">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Company (optional)"
                            />
                        </div>
                    </div>
                    <div className="col-xl-12">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Address"
                                required
                            />
                        </div>
                    </div>
                    <div className="col-xl-12">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="apartment"
                                value={formData.apartment}
                                onChange={handleChange}
                                placeholder="Apartment, unit, etc. (optional)"
                            />
                        </div>
                    </div>
                    <div className="col-xl-12">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                placeholder="Town / City"
                                required
                            />
                        </div>
                    </div>
                </div>
                <div className="row bs-gutter-x-20">
                    <div className="col-xl-6">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                placeholder="State"
                                required
                            />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="billing_input_box">
                            <input
                                type="text"
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleChange}
                                placeholder="Zip code"
                                pattern="[0-9]*"
                            />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="billing_input_box">
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email address"
                                required
                            />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="billing_input_box">
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Phone"
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12">
                        <div className="billing_input_box">
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Order notes (optional)"
                            ></textarea>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12">
                        <div className="checked-box">
                            <input
                                type="checkbox"
                                name="createAccount"
                                id="createAccount"
                                checked={formData.createAccount}
                                onChange={handleChange}
                            />
                            <label htmlFor="createAccount"><span></span>Create an account?</label>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-xl-12">
                        <div className="billing_details_form-btns">
                            <div className="billing_details_form-btn-1">
                                <Link to="/products" className="thm-btn">
                                    Continue Shopping <span className="icon-right-arrow"></span>
                                </Link>
                            </div>
                            <div className="billing_details_form-btn-2">
                                <Link to="/cart" className="thm-btn">
                                    Return To Cart<span className="icon-right-arrow"></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default BillingForm;
