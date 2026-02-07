import React from 'react';

const SlidingText = () => {
    return (
        <section className="sliding-text">
            <div className="sliding-text__wrap">
                <ul className="sliding-text__list list-unstyled marquee_mode">
                    <li>
                        <h2 data-hover="Front end Development" className="sliding-text__title">
                            Front end Development
                        </h2>
                        <span></span>
                    </li>
                    <li>
                        <h2 data-hover="UI/UX Design" className="sliding-text__title">
                            UI/UX Design
                        </h2>
                        <span></span>
                    </li>
                    <li>
                        <h2 data-hover="Product Design" className="sliding-text__title">
                            Product Design
                        </h2>
                        <span></span>
                    </li>
                    <li>
                        <h2 data-hover="Digital Marketing" className="sliding-text__title">
                            Digital Marketing
                        </h2>
                        <span></span>
                    </li>
                    <li>
                        <h2 data-hover="Website Design" className="sliding-text__title">
                            Website Design
                        </h2>
                        <span></span>
                    </li>
                    <li>
                        <h2 data-hover="APP Development" className="sliding-text__title">
                            APP Development
                        </h2>
                        <span></span>
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default SlidingText;
