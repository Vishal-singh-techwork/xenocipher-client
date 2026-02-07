import React, { useState } from 'react';

/**
 * InquiryModal - B2B Sales Inquiry Form Modal
 */
const InquiryModal = ({ isOpen, onClose, productName }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: `I am interested in learning more about "${productName}". Please provide additional details.`
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send an email or store in DB
        console.log('Inquiry submitted:', { ...formData, productName });
        alert('Thank you for your inquiry! Our sales team will contact you shortly.');
        onClose();
    };

    return (
        <div className="inquiry-modal-overlay" onClick={onClose}>
            <div className="inquiry-modal-content" onClick={e => e.stopPropagation()}>
                <div className="inquiry-modal-header">
                    <h3>Sales Inquiry</h3>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <div className="inquiry-modal-body">
                    <p>Request a quote or more information for: <strong>{productName}</strong></p>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Your Name"
                            />
                        </div>
                        <div className="form-group">
                            <label>Work Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="name@company.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Company Name</label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                required
                                placeholder="Company Ltd."
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="4"
                            ></textarea>
                        </div>
                        <button type="submit" className="thm-btn">
                            Submit Inquiry
                            <span className="icon-right-arrow"></span>
                        </button>
                    </form>
                </div>
            </div>
            <style jsx>{`
                .inquiry-modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 9999;
                }
                .inquiry-modal-content {
                    background: #fff;
                    padding: 30px;
                    border-radius: 8px;
                    width: 100%;
                    max-width: 500px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                }
                .inquiry-modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 10px;
                }
                .inquiry-modal-header h3 {
                    margin: 0;
                    color: #222;
                }
                .close-btn {
                    background: none;
                    border: none;
                    font-size: 28px;
                    cursor: pointer;
                    color: #666;
                }
                .form-group {
                    margin-bottom: 15px;
                }
                .form-group label {
                    display: block;
                    margin-bottom: 5px;
                    font-weight: 600;
                    color: #444;
                }
                .form-group input, .form-group textarea {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                }
                .thm-btn {
                    width: 100%;
                    margin-top: 10px;
                }
            `}</style>
        </div>
    );
};

export default InquiryModal;
