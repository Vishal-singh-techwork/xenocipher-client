import React from 'react';
import { Link } from 'react-router-dom';

/**
 * CartTable - Table of cart items with quantity controls
 */
const CartTable = ({ items, onUpdateQuantity, onRemoveItem }) => {
    return (
        <div className="table-responsive">
            <table className="table cart-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Remove</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <div className="product-box">
                                    <div className="img-box">
                                        <img src={item.image} alt={item.title} />
                                    </div>
                                    <h3><Link to="/product-details">{item.title}</Link></h3>
                                </div>
                            </td>
                            <td>${item.price.toFixed(2)}</td>
                            <td>
                                <div className="quantity-box">
                                    <input
                                        type="number"
                                        defaultValue={item.quantity}
                                        onChange={(e) => onUpdateQuantity && onUpdateQuantity(item.id, parseInt(e.target.value))}
                                    />
                                </div>
                            </td>
                            <td>${(item.price * item.quantity).toFixed(2)}</td>
                            <td>
                                <div
                                    className="cross-icon"
                                    onClick={() => onRemoveItem && onRemoveItem(item.id)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <i className="fa fa-times"></i>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CartTable;
