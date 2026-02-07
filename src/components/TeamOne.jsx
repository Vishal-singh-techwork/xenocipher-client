import React from 'react';
import { Link } from 'react-router-dom';

const teamMembers = [
    {
        id: 1,
        name: 'Sophia Bennett',
        designation: 'CEO & Founder',
        image: 'assets/images/team/team-1-1.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 2,
        name: 'Liam Johnson',
        designation: 'Operations Manager',
        image: 'assets/images/team/team-1-2.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 3,
        name: 'Ethan Miller',
        designation: 'Lead Designer',
        image: 'assets/images/team/team-1-3.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 4,
        name: 'Isabella Davis',
        designation: 'Marketing Manager',
        image: 'assets/images/team/team-1-4.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 5,
        name: 'Noah Wilson',
        designation: 'Senior Developer',
        image: 'assets/images/team/team-1-5.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 6,
        name: 'Mia Brown',
        designation: 'Project Coordinator',
        image: 'assets/images/team/team-1-6.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 7,
        name: 'Lucas Taylor',
        designation: 'UI/UX Specialist',
        image: 'assets/images/team/team-1-7.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    },
    {
        id: 8,
        name: 'Amelia Moore',
        designation: 'Software Engineer',
        image: 'assets/images/team/team-1-8.jpg',
        socials: [
            { icon: 'icon-facebook', link: '#' },
            { icon: 'icon-dribble', link: '#' },
            { icon: 'icon-linkedin', link: '#' }
        ]
    }
];

const TeamOne = () => {
    return (
        <section className="team-one team-page">
            <div className="team-one__shape-1">
                <img src="assets/images/shapes/team-one-shape-1.png" alt="" />
            </div>
            <div className="team-one__shape-2"></div>
            <div className="team-one__shape-3">
                <img src="assets/images/shapes/team-one-shape-3.png" alt="" />
            </div>
            <div className="team-one__shape-4"></div>
            <div className="team-one__shape-5">
                <img src="assets/images/shapes/team-one-shape-5.png" alt="" />
            </div>
            <div className="container">
                <div className="section-title text-center sec-title-animation animation-style2">
                    <div className="section-title__tagline-box">
                        <div className="section-title__tagline-shape-1"></div>
                        <span className="section-title__tagline">Our Expert Team</span>
                        <div className="section-title__tagline-shape-2"></div>
                    </div>
                    <h2 className="section-title__title title-animation">Meet the Dedicated Minds <br /> Behind Our Success</h2>
                </div>
                <div className="row">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={`${100 * member.id}ms`}>
                            <div className="team-one__single">
                                <div className="team-one__img-box">
                                    <div className="team-one__img">
                                        <img src={member.image} alt={member.name} />
                                    </div>
                                    <div className="team-one__social-box-inner">
                                        <div className="team-one__social-box">
                                            <div className="team-one__social">
                                                {member.socials.map((social, index) => (
                                                    <a key={index} href={social.link}><span className={social.icon}></span></a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="team-one__content">
                                    <div className="team-one__title-box">
                                        <p className="team-one__sub-title"><span></span>{member.designation}</p>
                                        <h3 className="team-one__title"><Link to="/team-details">{member.name}</Link></h3>
                                    </div>
                                    <div className="team-one__arrow">
                                        <Link to="/team-details">
                                            <span className="icon-right-arrow"></span>
                                        </Link>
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

export default TeamOne;
