import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function Welcome({ auth }) {
    const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
        plan: "starter",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log("Contact form submitted:", contactForm);
    };

    const handleChange = (e) => {
        setContactForm({
            ...contactForm,
            [e.target.name]: e.target.value,
        });
    };

    const pricingPlans = [
        {
            name: "Starter",
            price: "$49",
            period: "/month",
            description: "Perfect for small businesses",
            features: [
                "1,000 SMS messages",
                "500 WhatsApp messages",
                "Unlimited Telegram",
                "1 Tenant Account",
                "Basic Analytics",
                "Email Support",
                "API Access",
            ],
            buttonText: "Get Started",
            popular: false,
        },
        {
            name: "Growth",
            price: "$149",
            period: "/month",
            description: "For growing businesses",
            features: [
                "10,000 SMS messages",
                "2,500 WhatsApp messages",
                "Unlimited Telegram",
                "5 Tenant Accounts",
                "Advanced Analytics",
                "Priority Support",
                "Custom Sender IDs",
                "Webhook Support",
            ],
            buttonText: "Choose Growth",
            popular: true,
        },
        {
            name: "Enterprise",
            price: "$499",
            period: "/month",
            description: "For large organizations",
            features: [
                "50,000 SMS messages",
                "10,000 WhatsApp messages",
                "Unlimited Telegram",
                "Unlimited Tenants",
                "Real-time Analytics",
                "24/7 Phone Support",
                "Custom Integrations",
                "Dedicated Account Manager",
                "SLA Guarantee",
            ],
            buttonText: "Contact Sales",
            popular: false,
        },
    ];

    const features = [
        {
            icon: "📱",
            title: "Multi-Channel Messaging",
            description:
                "Send SMS, WhatsApp, and Telegram messages from a single API",
            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "⚡",
            title: "High-Performance API",
            description:
                "99.9% uptime SLA with enterprise-grade reliability and speed",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "🔒",
            title: "Enterprise Security",
            description:
                "End-to-end encryption, SOC2 compliance, and GDPR ready",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "🌍",
            title: "Global Reach",
            description:
                "Connect with customers in 190+ countries with local numbers",
            image: "https://images.unsplash.com/photo-1511184150666-9bb7d41a88f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
    ];

    const useCases = [
        {
            title: "Customer Notifications",
            description: "Send OTPs, alerts, and updates",
            icon: "🔔",
            color: "from-blue-400 to-blue-600",
        },
        {
            title: "Marketing Campaigns",
            description: "Engage customers with targeted messages",
            icon: "📈",
            color: "from-purple-400 to-purple-600",
        },
        {
            title: "Two-Factor Auth",
            description: "Secure logins with SMS verification",
            icon: "🔐",
            color: "from-green-400 to-green-600",
        },
        {
            title: "Appointment Reminders",
            description: "Reduce no-shows with automated reminders",
            icon: "📅",
            color: "from-pink-400 to-pink-600",
        },
    ];

    const testimonials = [
        {
            quote: "EDGE reduced our customer support costs by 40% while improving response times. Their API is incredibly reliable.",
            author: "Sarah K.",
            role: "CTO, TechStart Africa",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
        },
        {
            quote: "The multi-tenant architecture allowed us to scale our agency business without technical headaches.",
            author: "James M.",
            role: "CEO, Digital Solutions Ltd",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
        },
        {
            quote: "Switching to EDGE saved us thousands monthly. Their WhatsApp integration is seamless and reliable.",
            author: "Amina B.",
            role: "Head of Comms, E-commerce Platform",
            avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
        },
    ];

    return (
        <>
            <Head title="EDGE Communications - Multi-Channel Messaging Platform" />

            {/* Navigation - Twilio Style */}
            <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center">
                                <span className="text-2xl font-bold text-blue-600">
                                    EDGE
                                </span>
                                <span className="text-2xl font-bold text-gray-800 ml-1">
                                    Communications
                                </span>
                            </div>
                            <div className="hidden md:ml-10 md:flex md:space-x-8">
                                <a
                                    href="#features"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Products
                                </a>
                                <a
                                    href="#solutions"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Solutions
                                </a>
                                <a
                                    href="#developers"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Developers
                                </a>
                                <a
                                    href="#pricing"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Pricing
                                </a>
                                <a
                                    href="#contact"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            {auth.user ? (
                                <Link
                                    href={route("dashboard")}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route("login")}
                                        className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href={route("register")}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors duration-200"
                                    >
                                        Get Started Free
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section - Twilio Style */}
            <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 z-0"></div>
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                                    <span className="block">Programmable</span>
                                    <span className="block text-blue-300">
                                        Communications
                                    </span>
                                </h1>
                                <p className="mt-3 text-base text-blue-100 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Build customer engagement with SMS,
                                    WhatsApp, and Telegram APIs. Trusted by
                                    developers and enterprises across Africa.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link
                                            href={route("register")}
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                                        >
                                            Start Building Free
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <a
                                            href="#contact"
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10"
                                        >
                                            Contact Sales
                                        </a>
                                    </div>
                                </div>
                                <p className="mt-3 text-sm text-blue-200">
                                    Free trial includes $15 in credits. No
                                    credit card required.
                                </p>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img
                        className="h-56 w-full object-cover object-center sm:h-72 md:h-96 lg:w-full lg:h-full"
                        src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
                        alt="API code and communication illustration"
                    />
                </div>
            </div>

            {/* Features Section - Twilio Style */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
                            Build Better Communications
                        </h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Everything you need to connect with customers
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            APIs that developers love, with the reliability
                            enterprises trust
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((feature, index) => (
                                <div key={index} className="pt-6">
                                    <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8">
                                        <div className="-mt-6">
                                            <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-md shadow-lg">
                                                <span className="text-2xl text-white">
                                                    {feature.icon}
                                                </span>
                                            </div>
                                            <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">
                                                {feature.title}
                                            </h3>
                                            <p className="mt-5 text-base text-gray-500">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Use Cases Section */}
            <div id="solutions" className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Powering Modern Businesses
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            From startups to enterprises, EDGE helps you engage
                            customers at every touchpoint
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {useCases.map((useCase, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                            >
                                <div
                                    className={`bg-gradient-to-r ${useCase.color} p-6`}
                                >
                                    <span className="text-3xl">
                                        {useCase.icon}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {useCase.title}
                                    </h3>
                                    <p className="mt-2 text-gray-600">
                                        {useCase.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Trusted by Developers & Businesses
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            See what our customers say about EDGE Communications
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
                            >
                                <div className="flex items-center">
                                    <img
                                        className="h-12 w-12 rounded-full"
                                        src={testimonial.avatar}
                                        alt={testimonial.author}
                                    />
                                    <div className="ml-4">
                                        <div className="text-lg font-medium text-gray-900">
                                            {testimonial.author}
                                        </div>
                                        <div className="text-gray-500">
                                            {testimonial.role}
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-6 text-gray-600 italic">
                                    "{testimonial.quote}"
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pricing Section - Twilio Style */}
            <div id="pricing" className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Simple, Pay-As-You-Go Pricing
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            Only pay for what you use. No hidden fees.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`bg-white rounded-lg shadow-lg overflow-hidden ${
                                    plan.popular
                                        ? "ring-2 ring-blue-500 transform scale-105"
                                        : ""
                                }`}
                            >
                                {plan.popular && (
                                    <div className="bg-blue-600 text-white text-center py-2">
                                        <span className="font-semibold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {plan.name}
                                    </h3>
                                    <div className="mt-4 flex items-baseline">
                                        <span className="text-5xl font-extrabold text-gray-900">
                                            {plan.price}
                                        </span>
                                        <span className="ml-1 text-xl font-semibold text-gray-500">
                                            {plan.period}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-gray-600">
                                        {plan.description}
                                    </p>
                                    <ul className="mt-6 space-y-4">
                                        {plan.features.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start"
                                            >
                                                <svg
                                                    className="flex-shrink-0 h-6 w-6 text-green-500"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>
                                                <span className="ml-3 text-gray-700">
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-8">
                                        <button
                                            className={`w-full py-3 px-6 rounded-md text-lg font-semibold ${
                                                plan.popular
                                                    ? "bg-blue-600 text-white hover:bg-blue-700"
                                                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                                            } transition-colors duration-200`}
                                        >
                                            {plan.buttonText}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pay-as-you-go */}
                    <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-gray-900">
                                Pay As You Go
                            </h3>
                            <p className="mt-2 text-gray-600">
                                Perfect for testing and small-scale usage
                            </p>
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="text-center p-4 bg-blue-50 rounded-lg">
                                    <div className="text-3xl font-bold text-blue-600">
                                        $0.015
                                    </div>
                                    <div className="text-gray-600">per SMS</div>
                                </div>
                                <div className="text-center p-4 bg-purple-50 rounded-lg">
                                    <div className="text-3xl font-bold text-purple-600">
                                        $0.01
                                    </div>
                                    <div className="text-gray-600">
                                        per WhatsApp message
                                    </div>
                                </div>
                                <div className="text-center p-4 bg-green-50 rounded-lg">
                                    <div className="text-3xl font-bold text-green-600">
                                        $0.005
                                    </div>
                                    <div className="text-gray-600">
                                        per Telegram message
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Developer Section */}
            <div id="developers" className="py-12 bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-400 font-semibold tracking-wide uppercase">
                            For Developers
                        </h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                            Built for developers, by developers
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-300 lg:mx-auto">
                            Comprehensive documentation, SDKs, and developer
                            tools to get you started in minutes
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="bg-gray-800 rounded-lg p-8">
                            <div className="text-white mb-4 flex items-center">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <span className="ml-4 font-mono text-sm">
                                    example.js
                                </span>
                            </div>
                            <pre className="text-gray-300 text-sm overflow-x-auto">
                                {`// Send SMS with EDGE API
const edge = require('edge-communications');

const client = new edge.Client({
  accountSid: process.env.EDGE_ACCOUNT_SID,
  authToken: process.env.EDGE_AUTH_TOKEN
});

client.messages.create({
  to: '+260950003929',
  from: '+260950003930',
  body: 'Your verification code is 123456'
})
.then(message => console.log(message.sid))
.catch(error => console.error(error));

// Send WhatsApp message
client.whatsapp.messages.create({
  to: 'whatsapp:+260950003929',
  from: 'whatsapp:+260950003930',
  body: 'Hello from EDGE!'
});`}
                            </pre>
                            <div className="mt-6 flex space-x-4">
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                                    View Documentation
                                </button>
                                <button className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600">
                                    API Reference
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        <span className="block">Ready to get started?</span>
                        <span className="block text-blue-200">
                            Get $15 in free credits today.
                        </span>
                    </h2>
                    <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
                        <div className="inline-flex rounded-md shadow">
                            <Link
                                href={route("register")}
                                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50"
                            >
                                Start Free Trial
                            </Link>
                        </div>
                        <div className="ml-3 inline-flex rounded-md shadow">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-500 hover:bg-blue-600"
                            >
                                Contact Sales
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
                        <div className="col-span-2">
                            <span className="text-2xl font-bold text-white">
                                EDGE
                            </span>
                            <span className="text-2xl font-bold text-blue-400 ml-1">
                                Communications
                            </span>
                            <p className="mt-4 text-gray-400 max-w-xs">
                                Building Africa's communication infrastructure,
                                one API call at a time.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                                Product
                            </h3>
                            <ul className="mt-4 space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        SMS API
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        WhatsApp API
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Telegram API
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Voice API
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                                Developers
                            </h3>
                            <ul className="mt-4 space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        API Reference
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        SDKs & Libraries
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Help Center
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                                Company
                            </h3>
                            <ul className="mt-4 space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Blog
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Careers
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Contact
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                                Legal
                            </h3>
                            <ul className="mt-4 space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Privacy
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Terms
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Compliance
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Security
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 border-t border-gray-700 pt-8">
                        <p className="text-base text-gray-400 text-center">
                            © {new Date().getFullYear()} EDGE Communications.
                            All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}
