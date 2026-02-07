import React, { useState, useEffect, useRef } from 'react';
import './AiChatWidget.css';

const AiChatWidget = () => {
    // State
    const [isOpen, setIsOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isAdminOpen, setIsAdminOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [quickOptions, setQuickOptions] = useState([]);
    const [leads, setLeads] = useState([]);
    const [adminView, setAdminView] = useState('cards');
    const [loginError, setLoginError] = useState('');
    const [adminPassword, setAdminPassword] = useState('');

    // Refs
    const messagesEndRef = useRef(null);
    const businessInfo = useRef({});
    const leadData = useRef({});
    const phase = useRef('welcome');
    const step = useRef(0);

    // Config
    const CFG = {
        adminPassword: "admin123",
        companyName: "Xenocipher",
        phone: "+91 9315999716",
        email: "sales@xenocipher.com",
        website: "https://www.xenocipher.com/",
        services: {
            'web development': {
                name: 'Web Development',
                price: '₹25,000 - ₹2,00,000',
                desc: 'Custom websites, e-commerce platforms, web applications',
                features: ['Responsive Design', 'SEO Optimized', 'Admin Panel', 'Payment Gateway', 'Fast Loading'],
                timeline: '2-8 weeks',
                popular: true
            },
            'mobile app': {
                name: 'Mobile App Development',
                price: '₹50,000 - ₹5,00,000',
                desc: 'Android & iOS apps using Flutter, React Native, Native',
                features: ['Cross Platform', 'Push Notifications', 'Offline Mode', 'In-App Purchases', 'Analytics'],
                timeline: '4-16 weeks',
                popular: true
            },
            'digital marketing': {
                name: 'Digital Marketing',
                price: '₹15,000 - ₹1,00,000/month',
                desc: 'Complete digital marketing solutions',
                features: ['SEO', 'Google Ads', 'Social Media Marketing', 'Content Marketing', 'Email Marketing'],
                timeline: 'Monthly Retainer',
                popular: true
            },
            'ai solutions': {
                name: 'AI & Automation',
                price: '₹75,000 - ₹10,00,000',
                desc: 'AI chatbots, ML models, business automation',
                features: ['Custom Chatbots', 'Data Analysis', 'Process Automation', 'Predictive Models', 'API Integration'],
                timeline: '6-20 weeks',
                popular: false
            },
            'cloud services': {
                name: 'Cloud & DevOps',
                price: '₹20,000 - ₹2,00,000/month',
                desc: 'AWS, Azure, GCP setup and management',
                features: ['Server Setup', '24/7 Monitoring', 'Auto Scaling', 'Security', 'CI/CD Pipeline'],
                timeline: '1-4 weeks setup',
                popular: false
            },
            'graphic design': {
                name: 'Graphic Design',
                price: '₹10,000 - ₹1,00,000',
                desc: 'Logo, branding, UI/UX, marketing materials',
                features: ['Logo Design', 'Brand Identity', 'UI/UX Design', 'Social Media Graphics', 'Print Design'],
                timeline: '1-3 weeks',
                popular: false
            },
            'ecommerce': {
                name: 'E-Commerce Solutions',
                price: '₹40,000 - ₹3,00,000',
                desc: 'Complete online store setup with payment integration',
                features: ['Product Management', 'Payment Gateway', 'Inventory', 'Order Tracking', 'Multi-vendor'],
                timeline: '3-10 weeks',
                popular: true
            }
        },
        serviceList: ['Web Development', 'Mobile App', 'Digital Marketing', 'E-Commerce', 'AI Solutions', 'Cloud Services', 'Graphic Design'],
        budgetList: ['Under ₹25,000', '₹25,000 - ₹50,000', '₹50,000 - ₹1,00,000', '₹1,00,000 - ₹5,00,000', 'Above ₹5,00,000'],
        timelineList: ['Urgent (ASAP)', '1-2 Weeks', '1 Month', '2-3 Months', 'Flexible / Not Sure'],
        purposeList: ['New Project', 'Upgrade Existing', 'Consultation', 'Get Quote', 'Partnership']
    };

    // Rules
    const RULES = {
        greetings: {
            patterns: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste', 'hii', 'helo'],
            response: `Hello! 👋 Welcome to **${CFG.companyName}**!\n\nI'm your AI Sales Agent, here to help you find the perfect solution for your business needs.\n\nHow can I assist you today?`,
            quick: ['View Services', 'Get Quote', 'Talk to Expert', 'About Company']
        },
        pricing: {
            patterns: ['price', 'cost', 'pricing', 'rate', 'charge', 'fee', 'budget', 'kitna', 'paisa', 'amount'],
            response: `💰 **Our Pricing Overview:**\n\n${Object.values(CFG.services).map(s => `• **${s.name}:** ${s.price}`).join('\n')}\n\n*Final pricing depends on project scope and requirements.*\n\nWould you like a detailed quote for any specific service?`,
            quick: CFG.serviceList.slice(0, 4)
        },
        services: {
            patterns: ['service', 'what do you', 'offer', 'provide', 'work', 'kya karte'],
            response: `🚀 **Our Services:**\n\n${Object.values(CFG.services).map(s => `${s.popular ? '⭐' : '•'} **${s.name}**\n   ${s.desc}`).join('\n\n')}\n\nWhich service interests you?`,
            quick: CFG.serviceList.slice(0, 4)
        },
        contact: {
            patterns: ['contact', 'call', 'phone', 'email', 'reach', 'talk', 'human', 'person', 'support'],
            response: `📞 **Contact Us:**\n\n📱 Phone: **${CFG.phone}**\n📧 Email: **${CFG.email}**\n🌐 Website: **${CFG.website}**\n\nOr I can collect your details and have our team call you within 24 hours!\n\nWould you like us to call you back?`,
            quick: ['Yes, Call Me', 'Send Email', 'Continue Chat']
        },
        timeline: {
            patterns: ['time', 'duration', 'long', 'days', 'weeks', 'delivery', 'deadline', 'kitne din'],
            response: `⏱️ **Project Timelines:**\n\n${Object.values(CFG.services).map(s => `• **${s.name}:** ${s.timeline}`).join('\n')}\n\n*Actual timeline may vary based on project complexity.*`,
            quick: ['Get Started', 'Discuss Requirements', 'View Portfolio']
        },
        portfolio: {
            patterns: ['portfolio', 'previous', 'work', 'sample', 'example', 'client', 'case study', 'reference'],
            response: `📁 **Our Portfolio:**\n\n✅ 500+ Projects Completed\n✅ 200+ Happy Clients\n✅ 15+ Industries Served\n✅ 98% Client Satisfaction\n\nOur team will share relevant case studies based on your industry. Would you like to share your requirements?`,
            quick: ['Share Requirements', 'View Services', 'Get Quote']
        },
        about: {
            patterns: ['about', 'company', 'who are', 'tell me about', 'your company', 'background'],
            response: `🏢 **About ${CFG.companyName}:**\n\nWe are a leading technology solutions provider with:\n\n• 🎯 10+ Years of Experience\n• 👥 50+ Expert Team Members\n• 🌍 Clients in 20+ Countries\n• 🏆 Award-Winning Solutions\n\nWe specialize in transforming businesses through innovative technology solutions.\n\nHow can we help transform your business?`,
            quick: ['View Services', 'Get Quote', 'Contact Us']
        },
        help: {
            patterns: ['help', 'assist', 'support', 'guide', 'how to', 'need help'],
            response: `🤝 **How Can I Help You?**\n\nI can assist you with:\n\n• 📦 Service Information\n• 💰 Pricing & Quotes\n• ⏱️ Project Timelines\n• 📞 Connecting with Experts\n• 📋 Starting a New Project\n\nJust ask me anything or select from the options below!`,
            quick: ['View Services', 'Get Quote', 'Pricing', 'Contact Us']
        },
        thanks: {
            patterns: ['thank', 'thanks', 'thx', 'appreciate', 'helpful', 'great', 'awesome', 'dhanyawad', 'shukriya'],
            response: `You're welcome! 😊\n\nI'm always here to help. Is there anything else you'd like to know about our services?\n\nOr would you like to proceed with getting a quote?`,
            quick: ['Get Quote', 'View Services', 'Contact Us', 'No, Thanks']
        },
        bye: {
            patterns: ['bye', 'goodbye', 'see you', 'later', 'exit', 'close', 'end'],
            response: `Thank you for chatting with us! 👋\n\nFeel free to come back anytime. Our team is always here to help!\n\n📞 ${CFG.phone}\n📧 ${CFG.email}\n\nHave a great day! 🌟`,
            quick: ['Start New Chat', 'Get Quote', 'Contact Us']
        }
    };

    // Flows
    const welcomeFlow = [
        {
            msg: `🤖 **Hello! I'm your AI Sales Agent.**\n\nBefore I assist you, I need to understand your business better.\n\nPlease tell me, what is the **name of your website or business**?`,
            field: 'businessName',
            validate: x => x.length >= 2,
            error: 'Please enter a valid business name'
        },
        {
            msg: d => `Great! **${d.businessName}** sounds interesting! 🎯\n\nWhat is the **main purpose** of your business or website?`,
            field: 'purpose',
            quick: ['E-Commerce', 'Service Business', 'Portfolio', 'Blog/Content', 'Corporate', 'Startup', 'Other'],
            validate: x => x.length >= 2,
            error: 'Please describe your business purpose'
        },
        {
            msg: `Excellent! Now, what are the **key features** you currently have or need?\n\n(For example: user login, payment gateway, booking system, etc.)`,
            field: 'features',
            validate: x => x.length >= 3,
            error: 'Please mention at least a few features'
        },
        {
            msg: `Who is your **target audience**?\n\n(For example: small businesses, students, professionals, etc.)`,
            field: 'audience',
            quick: ['Small Business', 'Enterprise', 'Consumers', 'Students', 'Professionals', 'Everyone'],
            validate: x => x.length >= 2,
            error: 'Please describe your target audience'
        },
        {
            msg: `How does your **system currently work**? Or how do you want it to work?\n\n(Brief description is fine)`,
            field: 'workflow',
            validate: x => x.length >= 5,
            error: 'Please provide a brief description'
        },
        {
            msg: `Any **special functionalities** or unique requirements you have in mind?`,
            field: 'special',
            quick: ['AI Features', 'Automation', 'Integration', 'Multi-language', 'Custom Design', 'Not Sure'],
            validate: x => x.length >= 2,
            error: 'Please mention if any special features needed'
        }
    ];

    const leadFlow = [
        {
            msg: d => `Perfect! I now understand your business, **${d.businessName}**! 🎉\n\nTo provide you with the best solution and connect you with our experts, I need a few details.\n\nMay I know your **full name**?`,
            field: 'name',
            validate: x => x.length >= 2,
            error: 'Please enter your name'
        },
        {
            msg: d => `Nice to meet you, **${d.name}**! 🤝\n\nPlease share your **phone number** so our team can reach you:`,
            field: 'phone',
            validate: x => /^[0-9]{10,}$/.test(x.replace(/\D/g, '')),
            error: 'Please enter a valid phone number (10+ digits)'
        },
        {
            msg: `And your **email address**?`,
            field: 'email',
            validate: x => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x),
            error: 'Please enter a valid email address'
        },
        {
            msg: `Your **company name** or organization?`,
            field: 'company',
            validate: x => x.length >= 2,
            error: 'Please enter your company name'
        },
        {
            msg: `Which **service** are you most interested in?`,
            field: 'service',
            quick: CFG.serviceList,
            validate: x => x.length >= 2,
            error: 'Please select or type a service'
        },
        {
            msg: `What is your **approximate budget** for this project?`,
            field: 'budget',
            quick: CFG.budgetList,
            validate: x => x.length >= 2,
            error: 'Please select or enter your budget range'
        },
        {
            msg: `And your **expected timeline**?`,
            field: 'timeline',
            quick: CFG.timelineList,
            validate: x => x.length >= 2,
            error: 'Please select your timeline'
        }
    ];

    // Initialization
    useEffect(() => {
        const storedLeads = localStorage.getItem('ai_agent_leads');
        if (storedLeads) {
            setLeads(JSON.parse(storedLeads));
        }

        // Initialize Chat if empty
        if (messages.length === 0) {
            initChat();
        }

        // Keyboard shortcuts
        const handleKeyDown = (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                isLoggedIn ? setIsAdminOpen(true) : setIsLoginOpen(true);
            }
            if (e.key === 'Escape') {
                setIsLoginOpen(false);
                if (isLoggedIn) logout();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Scroll to bottom
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const initChat = () => {
        phase.current = 'welcome';
        step.current = 0;
        businessInfo.current = {};
        leadData.current = {};
        setMessages([]);
        setTimeout(() => {
            botMsg(welcomeFlow[0].msg);
            setQuickOptions([]);
        }, 500);
    };

    const botMsg = (txt, typing = false) => {
        if (typing) {
            setMessages(prev => [...prev, { type: 'bot', typing: true }]);
            return;
        }

        // Remove typing indicator if exists
        setMessages(prev => prev.filter(m => !m.typing));

        setMessages(prev => [...prev, { type: 'bot', text: txt }]);
    };

    const userMsg = (txt) => {
        setMessages(prev => [...prev, { type: 'user', text: txt }]);
    };

    const processInput = (m) => {
        // Chat Phase (Rule Based)
        if (phase.current === 'chat') {
            const matched = matchRule(m);
            if (matched) {
                botMsg('', true);
                setTimeout(() => {
                    botMsg(matched.response);
                    setQuickOptions(matched.quick || []);
                }, 800);
                return;
            }

            const svcMatch = matchService(m);
            if (svcMatch) {
                botMsg('', true);
                setTimeout(() => {
                    showServiceInfo(svcMatch);
                }, 800);
                return;
            }

            if (m.toLowerCase().match(/new|start|reset|again/)) {
                initChat();
                return;
            }

            botMsg('', true);
            setTimeout(() => {
                botMsg(`Thank you for your message! 📝\n\nI've noted that. Is there anything specific about our services you'd like to know?\n\nOr would you like to get a detailed quote?`);
                setQuickOptions(['View Services', 'Get Quote', 'Pricing', 'Contact Us']);
            }, 800);
            return;
        }

        // Welcome Phase
        if (phase.current === 'welcome') {
            const s = welcomeFlow[step.current];
            if (!s.validate(m)) {
                setTimeout(() => botMsg(`❌ ${s.error}. Please try again.`), 400);
                return;
            }
            businessInfo.current[s.field] = m;
            step.current++;

            botMsg('', true);
            setTimeout(() => {
                if (step.current < welcomeFlow.length) {
                    const next = welcomeFlow[step.current];
                    const msg = typeof next.msg === 'function' ? next.msg(businessInfo.current) : next.msg;
                    botMsg(msg);
                    setQuickOptions(next.quick || []);
                } else {
                    phase.current = 'lead_capture';
                    step.current = 0;
                    const first = leadFlow[0];
                    const msg = typeof first.msg === 'function' ? first.msg(businessInfo.current) : first.msg;
                    botMsg(msg);
                    setQuickOptions(first.quick || []);
                }
            }, 900);
            return;
        }

        // Lead Capture Phase
        if (phase.current === 'lead_capture') {
            const s = leadFlow[step.current];
            if (!s.validate(m)) {
                setTimeout(() => botMsg(`❌ ${s.error}. Please try again.`), 400);
                return;
            }
            leadData.current[s.field] = m;
            step.current++;

            botMsg('', true);
            setTimeout(() => {
                if (step.current < leadFlow.length) {
                    const next = leadFlow[step.current];
                    const msg = typeof next.msg === 'function' ? next.msg(leadData.current) : next.msg;
                    botMsg(msg);
                    setQuickOptions(next.quick || []);
                } else {
                    // Save Lead
                    saveLead();
                    phase.current = 'chat';
                    botMsg(`Thank you, **${leadData.current.name}**! ✅\n\nI have received your details. Our team will analyze your requirements for **${businessInfo.current.businessName}** and contact you shortly.\n\nIn the meantime, feel free to ask me anything about our services!`);
                    setQuickOptions(['View Services', 'See Portfolio', 'Pricing']);
                }
            }, 900);
            return;
        }
    };

    const matchRule = (txt) => {
        txt = txt.toLowerCase();
        for (const key in RULES) {
            if (RULES[key].patterns.some(p => txt.includes(p))) {
                return RULES[key];
            }
        }
        return null;
    };

    const matchService = (txt) => {
        txt = txt.toLowerCase();
        for (const key in CFG.services) {
            if (txt.includes(key) || CFG.services[key].name.toLowerCase().includes(txt)) {
                return CFG.services[key];
            }
        }
        return null;
    };

    const showServiceInfo = (svc) => {
        botMsg(`🌟 **${svc.name}**\n\n${svc.desc}\n\n• 💰 **Price:** ${svc.price}\n• ⏱️ **Timeline:** ${svc.timeline}\n\n**Key Features:**\n${svc.features.map(f => `• ${f}`).join('\n')}\n\nWould you like to proceed with this?`);
        setQuickOptions(['Get Quote', 'View Other Services', 'Contact Expert']);
    };

    const saveLead = () => {
        const lead = {
            ...leadData.current,
            business: businessInfo.current,
            time: new Date().toLocaleString()
        };
        const newLeads = [lead, ...leads];
        setLeads(newLeads);
        localStorage.setItem('ai_agent_leads', JSON.stringify(newLeads));
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;
        userMsg(inputValue);
        const text = inputValue;
        setInputValue('');
        setQuickOptions([]);
        processInput(text);
    };

    const handleQuickOption = (opt) => {
        setInputValue(opt);
        userMsg(opt);
        setQuickOptions([]);
        processInput(opt);
    };

    const handleLogin = () => {
        if (adminPassword === CFG.adminPassword) {
            setIsLoggedIn(true);
            setIsLoginOpen(false);
            setIsAdminOpen(true);
            setLoginError('');
            setAdminPassword('');
        } else {
            setLoginError('❌ Incorrect password. Please try again.');
        }
    };

    const logout = () => {
        setIsLoggedIn(false);
        setIsAdminOpen(false);
    };

    const clearAllLeads = () => {
        if (window.confirm('⚠️ Delete ALL leads? This cannot be undone!')) {
            if (window.confirm('Are you absolutely sure?')) {
                setLeads([]);
                localStorage.removeItem('ai_agent_leads');
            }
        }
    };

    const deleteLead = (index) => {
        if (window.confirm('Delete this lead?')) {
            const newLeads = [...leads];
            newLeads.splice(index, 1);
            setLeads(newLeads);
            localStorage.setItem('ai_agent_leads', JSON.stringify(newLeads));
        }
    };

    const exportCSV = () => {
        if (!leads.length) { alert('No leads to export!'); return; }

        const headers = ['Name', 'Phone', 'Email', 'Company', 'Service', 'Budget', 'Timeline', 'Business Name', 'Purpose', 'Features', 'Audience', 'Workflow', 'Special', 'Submitted'];
        let csv = headers.join(',') + '\n';

        leads.forEach(l => {
            csv += [
                `"${l.name}"`,
                `"${l.phone}"`,
                `"${l.email}"`,
                `"${l.company}"`,
                `"${l.service}"`,
                `"${l.budget}"`,
                `"${l.timeline}"`,
                `"${l.business?.businessName || ''}"`,
                `"${l.business?.purpose || ''}"`,
                `"${(l.business?.features || '').replace(/"/g, '""')}"`,
                `"${l.business?.audience || ''}"`,
                `"${(l.business?.workflow || '').replace(/"/g, '""')}"`,
                `"${l.business?.special || ''}"`,
                `"${l.time}"`
            ].join(',') + '\n';
        });

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ai-agent-leads-${Date.now()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const formatText = (text) => {
        if (typeof text !== 'string') return text;
        return text.split('\n').map((line, i) => (
            <React.Fragment key={i}>
                {line.split(/(\*\*.*?\*\*)/).map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={j}>{part.slice(2, -2)}</strong>;
                    }
                    return part;
                })}
                {i < text.split('\n').length - 1 && <br />}
            </React.Fragment>
        ));
    };

    return (
        <div className="ai-widget">
            {/* Floating Chat Button */}
            {!isOpen && (
                <div className="ai-btn" onClick={() => setIsOpen(true)}>
                    <i className="fas fa-robot"></i>
                    <span className="ai-badge"></span>
                </div>
            )}

            {/* Chat Window */}
            <div className={`ai-window ${isOpen ? 'open' : ''}`}>
                <div className="ai-header">
                    <div className="ai-header-content">
                        <div className="ai-header-left">
                            <div className="ai-avatar"><i className="fas fa-robot"></i></div>
                            <div>
                                <h4>AI Agent</h4>
                                <p><span className="ai-status"></span>Online • Ready to help</p>
                            </div>
                        </div>
                        <button className="ai-close" onClick={() => setIsOpen(false)}><i className="fas fa-times"></i></button>
                    </div>
                </div>
                <div className="ai-messages">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`ai-msg ${msg.type}`}>
                            {msg.type === 'bot' && (
                                <div className="ai-msg-icon"><i className="fas fa-robot"></i></div>
                            )}
                            <div className="ai-msg-bubble">
                                {msg.typing ? (
                                    <div className="ai-typing"><span></span><span></span><span></span></div>
                                ) : (
                                    formatText(msg.text)
                                )}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="ai-input-area">
                    <div className="ai-quick">
                        {quickOptions.map((opt, idx) => (
                            <button key={idx} className="ai-quick-btn" onClick={() => handleQuickOption(opt)}>{opt}</button>
                        ))}
                    </div>
                    <div className="ai-input-row">
                        <input
                            type="text"
                            className="ai-input"
                            placeholder="Type your message..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button className="ai-send" onClick={handleSend}><i className="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>

            {/* Admin Login Modal */}
            <div className={`ai-login-bg ${isLoginOpen ? 'open' : ''}`}>
                <div className="ai-login-box">
                    <button className="ai-login-close" onClick={() => setIsLoginOpen(false)}>&times;</button>
                    <div className="ai-lock-icon"><i className="fas fa-shield-alt"></i></div>
                    <h2>Admin Access</h2>
                    <p>Enter your password to access the lead management panel</p>
                    <input
                        type="password"
                        className={`ai-login-input ${loginError ? 'error' : ''}`}
                        placeholder="Enter admin password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                    />
                    {loginError && <p className="ai-login-error show">{loginError}</p>}
                    <button className="ai-login-btn" onClick={handleLogin}>
                        <i className="fas fa-unlock"></i> Access Dashboard
                    </button>
                </div>
            </div>

            {/* Admin Panel */}
            <div className={`ai-admin-bg ${isAdminOpen ? 'open' : ''}`}>
                <div className="ai-admin">
                    <div className="ai-admin-header">
                        <h3><i className="fas fa-chart-line"></i> Lead Management Dashboard</h3>
                        <div className="ai-stats">
                            <div className="ai-stat">
                                <div className="ai-stat-num">{leads.length}</div>
                                <div className="ai-stat-label">Total Leads</div>
                            </div>
                            <div className="ai-stat">
                                <div className="ai-stat-num">
                                    {leads.filter(l => new Date(l.time).toDateString() === new Date().toDateString()).length}
                                </div>
                                <div className="ai-stat-label">Today</div>
                            </div>
                        </div>
                        <div className="ai-admin-btns">
                            <button className="ai-admin-btn secondary" onClick={exportCSV}><i className="fas fa-file-csv"></i> CSV</button>
                            <button className="ai-admin-btn danger" onClick={clearAllLeads}><i className="fas fa-trash"></i> Clear</button>
                            <button className="ai-admin-btn secondary" onClick={logout}><i className="fas fa-sign-out-alt"></i> Exit</button>
                        </div>
                    </div>
                    <div className="ai-admin-body">
                        <div className="ai-tabs">
                            <button className={`ai-tab ${adminView === 'cards' ? 'active' : ''}`} onClick={() => setAdminView('cards')}>
                                <i className="fas fa-th-large"></i> Cards
                            </button>
                            <button className={`ai-tab ${adminView === 'table' ? 'active' : ''}`} onClick={() => setAdminView('table')}>
                                <i className="fas fa-table"></i> Table
                            </button>
                        </div>
                        
                        {leads.length === 0 ? (
                            <div className="ai-empty">
                                <i className="fas fa-inbox"></i>
                                <p>No leads collected yet.</p>
                            </div>
                        ) : adminView === 'cards' ? (
                            <div className="ai-leads-grid">
                                {leads.map((lead, idx) => (
                                    <div key={idx} className="ai-lead-card">
                                        <div className="ai-lead-header">
                                            <span className="ai-lead-num">#{leads.length - idx}</span>
                                            <span className="ai-lead-time"><i className="far fa-clock"></i> {lead.time}</span>
                                        </div>
                                        <div className="ai-lead-item">
                                            <span className="ai-lead-label">Contact</span>
                                            <span className="ai-lead-value">{lead.name}<br/>{lead.phone}<br/>{lead.email}</span>
                                        </div>
                                        <div className="ai-lead-item">
                                            <span className="ai-lead-label">Project</span>
                                            <span className="ai-lead-value">{lead.service}<br/>{lead.budget}</span>
                                        </div>
                                        {lead.business && (
                                            <div className="ai-lead-business">
                                                <h5>{lead.business.businessName}</h5>
                                                <p><strong>Purpose:</strong> {lead.business.purpose}</p>
                                                <p><strong>Features:</strong> {lead.business.features}</p>
                                            </div>
                                        )}
                                        <button className="ai-del-btn" onClick={() => deleteLead(idx)}><i className="fas fa-trash"></i> Remove</button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="ai-table-view">
                                <table className="ai-table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Name</th>
                                            <th>Contact</th>
                                            <th>Business</th>
                                            <th>Service</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {leads.map((lead, idx) => (
                                            <tr key={idx}>
                                                <td>{lead.time}</td>
                                                <td>{lead.name}</td>
                                                <td>{lead.phone}<br/>{lead.email}</td>
                                                <td>{lead.business?.businessName}</td>
                                                <td>{lead.service}</td>
                                                <td>
                                                    <button className="ai-del-btn" onClick={() => deleteLead(idx)}><i className="fas fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AiChatWidget;
