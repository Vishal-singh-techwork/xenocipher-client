import React, { useState, useEffect, useRef } from 'react';
import './Chatbot.css';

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

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [quickReplies, setQuickReplies] = useState([]);
    const [phase, setPhase] = useState('welcome'); // welcome, lead_capture, chat
    const [step, setStep] = useState(0);
    const [businessData, setBusinessData] = useState({});
    const [leadData, setLeadData] = useState({});
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            initChat();
        }
    }, [isOpen]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const initChat = () => {
        setPhase('welcome');
        setStep(0);
        setBusinessData({});
        setLeadData({});
        setMessages([]);

        setTimeout(() => {
            addBotMessage(welcomeFlow[0].msg);
            setQuickReplies([]);
        }, 500);
    };

    const addBotMessage = (text) => {
        setIsTyping(false);
        setMessages(prev => [...prev, { type: 'bot', text }]);
    };

    const addUserMessage = (text) => {
        setMessages(prev => [...prev, { type: 'user', text }]);
    };

    const formatText = (text) => {
        if (typeof text !== 'string') return '';
        return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .split('\n').map((item, key) => {
                return <span key={key}>{item.startsWith('• ') ? <><br />&bull; {item.substring(2)}</> : <><br />{item}</>}</span>
            });
    };

    const matchRule = (input) => {
        const lower = input.toLowerCase();
        for (const [key, rule] of Object.entries(RULES)) {
            for (const pattern of rule.patterns) {
                if (lower.includes(pattern)) {
                    return rule;
                }
            }
        }
        return null;
    };

    const matchService = (input) => {
        const lower = input.toLowerCase();
        for (const [key, svc] of Object.entries(CFG.services)) {
            if (lower.includes(key) || lower.includes(svc.name.toLowerCase())) {
                return svc;
            }
        }
        return null;
    };

    const showServiceInfo = (svc) => {
        let info = `📦 **${svc.name}**\n\n`;
        info += `💰 **Price:** ${svc.price}\n\n`;
        info += `📝 **Description:**\n${svc.desc}\n\n`;
        info += `✨ **Features:**\n${svc.features.map(f => '• ' + f).join('\n')}\n\n`;
        info += `⏱️ **Timeline:** ${svc.timeline}`;
        if (svc.popular) info += `\n\n⭐ *Popular Choice!*`;

        addBotMessage(info);
        setTimeout(() => {
            addBotMessage(`Would you like to proceed with **${svc.name}**?\n\nI can help you get started or provide a detailed quote!`);
            setQuickReplies(['Get Quote', 'View Other Services', 'Talk to Expert', 'Pricing Details']);
        }, 1000);
    };

    const saveLead = (finalData) => {
        const leads = JSON.parse(localStorage.getItem('ai_agent_leads') || '[]');
        const lead = {
            ...finalData,
            business: businessData,
            time: new Date().toLocaleString(),
            date: new Date().toDateString()
        };
        leads.push(lead);
        localStorage.setItem('ai_agent_leads', JSON.stringify(leads));

        let summary = `🎉 **Thank you, ${finalData.name}!**\n\nI've collected all your information. Our team will contact you within **24 hours**.\n\n📞 Or call us: **${CFG.phone}**\n📧 Email: **${CFG.email}**`;
        addBotMessage(summary);
        setQuickReplies(['View All Services', 'Portfolio', 'Start New Chat']);
        setPhase('chat');
    };

    const processInput = (userInput) => {
        if (phase === 'chat') {
            const matched = matchRule(userInput);
            if (matched) {
                setIsTyping(true);
                setTimeout(() => {
                    addBotMessage(matched.response);
                    setQuickReplies(matched.quick || []);
                }, 800);
                return;
            }

            const svcMatch = matchService(userInput);
            if (svcMatch) {
                setIsTyping(true);
                setTimeout(() => {
                    showServiceInfo(svcMatch);
                }, 800);
                return;
            }

            if (userInput.toLowerCase().match(/new|start|reset|again/)) {
                initChat();
                return;
            }

            setIsTyping(true);
            setTimeout(() => {
                addBotMessage(`Thank you for your message! 📝\n\nIs there anything specific about our services you'd like to know?\n\nOr would you like to get a detailed quote?`);
                setQuickReplies(['View Services', 'Get Quote', 'Pricing', 'Contact Us']);
            }, 800);
            return;
        }

        if (phase === 'welcome') {
            const currentStep = welcomeFlow[step];
            if (!currentStep.validate(userInput)) {
                addBotMessage(`❌ ${currentStep.error}. Please try again.`);
                return;
            }

            const newData = { ...businessData, [currentStep.field]: userInput };
            setBusinessData(newData);

            const nextStepIdx = step + 1;
            setIsTyping(true);

            setTimeout(() => {
                if (nextStepIdx < welcomeFlow.length) {
                    setStep(nextStepIdx);
                    const next = welcomeFlow[nextStepIdx];
                    const msg = typeof next.msg === 'function' ? next.msg(newData) : next.msg;
                    addBotMessage(msg);
                    setQuickReplies(next.quick || []);
                } else {
                    setPhase('lead_capture');
                    setStep(0);
                    const first = leadFlow[0];
                    const msg = typeof first.msg === 'function' ? first.msg(newData) : first.msg;
                    addBotMessage(msg);
                    setQuickReplies(first.quick || []);
                }
            }, 900);
            return;
        }

        if (phase === 'lead_capture') {
            const currentStep = leadFlow[step];
            if (!currentStep.validate(userInput)) {
                addBotMessage(`❌ ${currentStep.error}. Please try again.`);
                return;
            }

            const newData = { ...leadData, [currentStep.field]: userInput };
            setLeadData(newData);

            const nextStepIdx = step + 1;
            setIsTyping(true);

            setTimeout(() => {
                if (nextStepIdx < leadFlow.length) {
                    setStep(nextStepIdx);
                    const next = leadFlow[nextStepIdx];
                    const msg = typeof next.msg === 'function' ? next.msg({ ...businessData, ...newData }) : next.msg;
                    addBotMessage(msg);
                    setQuickReplies(next.quick || []);
                } else {
                    saveLead(newData);
                }
            }, 900);
            return;
        }
    };

    const handleSend = (text = input) => {
        const m = text.trim();
        if (!m) return;
        addUserMessage(m);
        setInput('');
        processInput(m);
    };

    return (
        <div className="ai-widget">
            {!isOpen && (
                <div id="aiBtn" className="ai-btn" onClick={() => setIsOpen(true)}>
                    <i className="fas fa-robot"></i>
                    <span className="ai-badge"></span>
                </div>
            )}

            <div id="aiWindow" className={`ai-window ${isOpen ? 'open' : ''}`}>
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

                <div id="aiMessages" className="ai-messages">
                    {messages.map((m, i) => (
                        <div key={i} className={`ai-msg ${m.type}`}>
                            {m.type === 'bot' && <div className="ai-msg-icon"><i className="fas fa-robot"></i></div>}
                            <div className="ai-msg-bubble" dangerouslySetInnerHTML={{ __html: m.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>') }}></div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="ai-msg bot">
                            <div className="ai-msg-icon"><i className="fas fa-robot"></i></div>
                            <div className="ai-msg-bubble">
                                <div className="ai-typing"><span></span><span></span><span></span></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="ai-input-area">
                    <div id="aiQuick" className="ai-quick">
                        {quickReplies.map((r, i) => (
                            <button key={i} className="ai-quick-btn" onClick={() => handleSend(r)}>{r}</button>
                        ))}
                    </div>
                    <div className="ai-input-row">
                        <input
                            type="text"
                            className="ai-input"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button className="ai-send" onClick={() => handleSend()}>
                            <i className="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;
