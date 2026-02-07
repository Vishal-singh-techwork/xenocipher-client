import React from 'react';

const ImageGallery = () => {
    return (
        <div className="services-details__img-box">
            <div className="row">
                <div className="col-xl-6">
                    <div className="services-details__img-box-img">
                        <img src="/assets/images/services/services-details-img-box-img-1.jpg" alt="" />
                    </div>
                </div>
                <div className="col-xl-6">
                    <div className="services-details__img-box-img">
                        <img src="/assets/images/services/services-details-img-box-img-2.jpg" alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageGallery;
