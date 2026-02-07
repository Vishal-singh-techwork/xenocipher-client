import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import NewsletterSection from '../components/Home/sections/NewsletterSection';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        console.log('Login submitted:', { email, password, rememberMe });
    };

    return (
        <>
            <SEO title="Login" />

            {/* Page Header */}
            <section className="page-header">
                <div className="page-header__bg" style={{ backgroundImage: 'url(assets/images/backgrounds/page-header-bg.jpg)' }}></div>
                <div className="container">
                    <div className="page-header__inner">
                        <h2 className="title-animation">Login</h2>
                        <div className="thm-breadcrumb__box">
                            <ul className="thm-breadcrumb list-unstyled">
                                <li><Link to="/"><i className="fas fa-home"></i>Home</Link></li>
                                <li><span className="icon-right-arrow-1"></span></li>
                                <li>Login</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Login Form */}
            <section className="login-one">
                <div className="container">
                    <div className="login-one__form">
                        <div className="inner-title text-center">
                            <h2 className="title-animation">Login Here</h2>
                        </div>
                        <form id="login-one__form" name="Login-one_form" onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <div className="input-box">
                                            <input
                                                type="email"
                                                name="form_email"
                                                id="formEmail"
                                                placeholder="Email..."
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <div className="input-box">
                                            <input
                                                type="password"
                                                name="form_password"
                                                id="formPassword"
                                                placeholder="Password..."
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-12">
                                    <div className="form-group">
                                        <button className="thm-btn" type="submit" data-loading-text="Please wait...">
                                            Login Here
                                            <span className="icon-right-arrow"></span>
                                        </button>
                                    </div>
                                </div>
                                <div className="remember-forget">
                                    <div className="checked-box1">
                                        <input
                                            type="checkbox"
                                            name="saveMyInfo"
                                            id="saveinfo"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                        />
                                        <label htmlFor="saveinfo">
                                            <span></span>
                                            Remember me
                                        </label>
                                    </div>
                                    <div className="forget">
                                        <Link to="#">Forget password?</Link>
                                    </div>
                                </div>

                                <div className="create-account text-center">
                                    <p>Not registered yet? <Link to="/sign-up">Create an Account</Link></p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <NewsletterSection />
        </>
    );
};

export default Login;
