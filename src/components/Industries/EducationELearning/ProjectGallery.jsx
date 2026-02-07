import React from 'react';

const ProjectGallery = () => {
    return (
        <div className="portfolio-details__portfolio-content">
            <div className="portfolio-details__img-box">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="portfolio-details__img-box-img">
                            <img src="/assets/images/project/portfolio-details-img-box-img-1.jpg" alt="" />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="portfolio-details__img-box-img">
                            <img src="/assets/images/project/portfolio-details-img-box-img-2.jpg" alt="" />
                        </div>
                    </div>
                    <div className="col-xl-12">
                        <div className="portfolio-details__img-box-img">
                            <img src="/assets/images/project/portfolio-details-img-box-img-3.jpg" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectGallery;
