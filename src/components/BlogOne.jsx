import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
    {
        id: 1,
        title: 'The Future is Now: A 2025 Guide to Digital Transformation',
        text: 'Dive into our collection of blogs where we share expert insights, helpful tips, and the latest trends in the industry',
        image: 'assets/images/blog/blog-page-1-1.jpg',
        user: 'assets/images/blog/blog-page-user-1.jpg',
        userName: 'Jordan Walk',
        date: 'April 5, 2025',
        comments: 80,
        tags: ['Digital', 'Technology']
    },
    {
        id: 2,
        title: '5 Key Trends Shaping the Future of Technology',
        text: 'Winning the Digital Race: The 2025 Transformation Roadmap. Next-Gen Digital Transformation',
        image: 'assets/images/blog/blog-page-1-2.jpg',
        user: 'assets/images/blog/blog-page-user-2.jpg',
        userName: 'John Smith',
        date: 'Jan 13, 2025',
        comments: 12,
        tags: ['IT Solutions', 'Innovation']
    },
    {
        id: 3,
        title: 'How to Maximize Efficiency with Smart Business Solutions',
        text: 'Leading with Purpose: Strategic Business Innovation in the Age of Technology',
        image: 'assets/images/blog/blog-page-1-3.jpg',
        user: 'assets/images/blog/blog-page-user-3.jpg',
        userName: 'Alisa Olivia',
        date: 'Jan 13, 2025',
        comments: 12,
        tags: ['Business', 'Efficiency']
    },
    {
        id: 4,
        title: 'Navigating the Complex World of AI and Machine Learning',
        text: 'Empowering Businesses with Data: The Crucial Role of Analytics in Decision Making',
        image: 'assets/images/blog/blog-page-1-4.jpg',
        user: 'assets/images/blog/blog-page-user-4.jpg',
        userName: 'David Miller',
        date: 'Feb 20, 2025',
        comments: 45,
        tags: ['AI', 'ML']
    },
    {
        id: 5,
        title: 'Securing Your Digital Assets in an Unpredictable World',
        text: 'Cybersecurity Best Practices: Protecting Your Business from Evolving Cyber Threats',
        image: 'assets/images/blog/blog-page-1-5.jpg',
        user: 'assets/images/blog/blog-page-user-5.jpg',
        userName: 'Sarah Jenkins',
        date: 'Mar 12, 2025',
        comments: 28,
        tags: ['Security', 'Cloud']
    },
    {
        id: 6,
        title: 'The Role of IoT in Modern Industrial Automation',
        text: 'Bridging the Gap: How Industrial IoT is Transforming Manufacturing Processes',
        image: 'assets/images/blog/blog-page-1-6.jpg',
        user: 'assets/images/blog/blog-page-user-6.jpg',
        userName: 'Robert Brown',
        date: 'April 10, 2025',
        comments: 34,
        tags: ['IoT', 'Automation']
    },
    {
        id: 7,
        title: 'Creating Impactful User Experiences through Design',
        text: 'Design Thinking: A User-Centric Approach to Building Successful Digital Products',
        image: 'assets/images/blog/blog-page-1-7.jpg',
        user: 'assets/images/blog/blog-page-user-7.jpg',
        userName: 'Emma Wilson',
        date: 'May 05, 2025',
        comments: 56,
        tags: ['Design', 'UI/UX']
    },
    {
        id: 8,
        title: 'Leveraging Cloud Computing for Business Scalability',
        text: 'Scaling with Speed: The Benefits of Cloud Infrastructure for Growing Enterprises',
        image: 'assets/images/blog/blog-page-1-8.jpg',
        user: 'assets/images/blog/blog-page-user-8.jpg',
        userName: 'James Lee',
        date: 'June 15, 2025',
        comments: 19,
        tags: ['Cloud', 'Scalability']
    },
    {
        id: 9,
        title: 'Building Resilient Software Architectures for the Future',
        text: 'Clean Code and Beyond: Principles for Developing Maintainable and Scalable Software',
        image: 'assets/images/blog/blog-page-1-9.jpg',
        user: 'assets/images/blog/blog-page-user-9.jpg',
        userName: 'Michael Clark',
        date: 'July 22, 2025',
        comments: 62,
        tags: ['Software', 'Architecture']
    }
];

const BlogOne = () => {
    return (
        <section className="blog-one">
            <div className="blog-one__shape-1"></div>
            <div className="blog-one__shape-2"></div>
            <div className="container">
                <div className="row">
                    {blogPosts.map((post) => (
                        <div key={post.id} className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${100 * post.id}ms`}>
                            <div className="blog-one__single">
                                <div className="blog-one__img">
                                    <img src={post.image} alt="" />
                                    <div className="blog-one__tags">
                                        {post.tags.map((tag, index) => (
                                            <span key={index}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="blog-one__content">
                                    <div className="blog-one__user">
                                        <div className="blog-one__user-img">
                                            <img src={post.user} alt="" />
                                        </div>
                                        <p className="blog-one__user-title">{post.userName}</p>
                                    </div>
                                    <ul className="blog-one__meta list-unstyled">
                                        <li>
                                            <Link to="/blog-details">
                                                <span className="far fa-calendar-alt"></span>{post.date}
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/blog-details">
                                                <span className="fal fa-comments"></span>{post.comments} Comments
                                            </Link>
                                        </li>
                                    </ul>
                                    <h3 className="blog-one__title">
                                        <Link to="/blog-details">{post.title}</Link>
                                    </h3>
                                    <p className="blog-one__text">{post.text}</p>
                                    <div className="blog-one__btn-box">
                                        <Link to="/blog-details" className="thm-btn">Read More<span className="icon-right-arrow"></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogOne;
