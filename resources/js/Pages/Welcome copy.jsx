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

    const clients = [
        {
            name: "ZamComputers",
            logo: "https://via.placeholder.com/150x80/1e40af/ffffff?text=ZamComputers",
            industry: "IT Solutions",
        },
        {
            name: "LifeSpot Technologies",
            logo: "https://via.placeholder.com/150x80/059669/ffffff?text=LifeSpot",
            industry: "Healthcare Tech",
        },
        {
            name: "EcoBank Zambia",
            logo: "https://via.placeholder.com/150x80/7c3aed/ffffff?text=EcoBank",
            industry: "Banking",
        },
        {
            name: "ZamMobile",
            logo: "https://via.placeholder.com/150x80/d97706/ffffff?text=ZamMobile",
            industry: "Telecom",
        },
        {
            name: "FarmFresh Zambia",
            logo: "https://via.placeholder.com/150x80/10b981/ffffff?text=FarmFresh",
            industry: "Agriculture",
        },
        {
            name: "LearnSmart Academy",
            logo: "https://via.placeholder.com/150x80/0ea5e9/ffffff?text=LearnSmart",
            industry: "Education",
        },
    ];

    const features = [
        {
            icon: "📱",
            title: "Multi-Channel Support",
            description:
                "Send messages via SMS, WhatsApp, and Telegram from a single platform.",
        },
        {
            icon: "📊",
            title: "Real-time Analytics",
            description:
                "Track delivery rates, engagement, and performance across all channels.",
        },
        {
            icon: "🔧",
            title: "API Integration",
            description:
                "Easy-to-use REST API with comprehensive documentation and SDKs.",
        },
        {
            icon: "👥",
            title: "Multi-Tenant Architecture",
            description:
                "Manage multiple clients or departments with isolated data and billing.",
        },
        {
            icon: "⚡",
            title: "High Performance",
            description:
                "Send millions of messages with 99.9% uptime and low latency.",
        },
        {
            icon: "🔒",
            title: "Enterprise Security",
            description:
                "End-to-end encryption, GDPR compliance, and SOC2 certification.",
        },
    ];

    const integrations = [
        "Laravel",
        "Node.js",
        "Python",
        "Java",
        "PHP",
        ".NET",
        "React",
        "Vue.js",
        "Flutter",
        "iOS",
        "Android",
    ];

    return (
        <>
            <Head title="EDGE Communications - Multi-Channel Messaging Platform" />

            {/* Navigation */}
            <nav className="bg-white shadow-lg sticky top-0 z-50">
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
                            <div className="hidden md:ml-6 md:flex md:space-x-8">
                                <a
                                    href="#features"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                >
                                    Features
                                </a>
                                <a
                                    href="#pricing"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                >
                                    Pricing
                                </a>
                                <a
                                    href="#clients"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                >
                                    Clients
                                </a>
                                <a
                                    href="#integrations"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                >
                                    Integrations
                                </a>
                                <a
                                    href="#docs"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                >
                                    Docs
                                </a>
                                <a
                                    href="#contact"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center">
                            {auth.user ? (
                                <Link
                                    href={route("dashboard")}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link
                                        href={route("login")}
                                        className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href={route("register")}
                                        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                                    >
                                        Start Free Trial
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                                    <span className="block">Multi-Channel</span>
                                    <span className="block text-blue-200">
                                        Communication Platform
                                    </span>
                                </h1>
                                <p className="mt-3 text-base text-blue-100 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Send SMS, WhatsApp, and Telegram messages
                                    from a single API. Built for scalability,
                                    reliability, and enterprise-grade
                                    performance.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link
                                            href={route("register")}
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 md:py-4 md:text-lg md:px-10"
                                        >
                                            Start Free Trial
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <a
                                            href="#demo"
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-700 hover:bg-blue-800 md:py-4 md:text-lg md:px-10"
                                        >
                                            Request Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img
                        className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
                        src="https://images.unsplash.com/photo-1551836026-d5c2e0c49b61?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
                        alt="Communication dashboard"
                    />
                </div>
            </div>

            {/* Features Section */}
            <section id="features" className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
                            Features
                        </h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Everything you need for communication
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            A complete platform for managing all your
                            communication channels
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature, index) => (
                                <div key={index} className="pt-6">
                                    <div className="flow-root bg-white rounded-lg px-6 pb-8 shadow-lg">
                                        <div className="-mt-6">
                                            <div className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-md shadow-lg">
                                                <span className="text-2xl">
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
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Simple, transparent pricing
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            All plans include our core features. Choose what's
                            best for your business.
                        </p>
                    </div>

                    <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`rounded-lg shadow-lg divide-y divide-gray-200 ${
                                    plan.popular
                                        ? "ring-2 ring-blue-500 transform scale-105"
                                        : ""
                                }`}
                            >
                                {plan.popular && (
                                    <div className="p-4 bg-blue-500 text-white text-center rounded-t-lg">
                                        <span className="font-semibold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}
                                <div className="p-6">
                                    <h3 className="text-lg font-medium text-gray-900">
                                        {plan.name}
                                    </h3>
                                    <p className="mt-4 text-sm text-gray-500">
                                        {plan.description}
                                    </p>
                                    <p className="mt-8">
                                        <span className="text-4xl font-extrabold text-gray-900">
                                            {plan.price}
                                        </span>
                                        <span className="text-base font-medium text-gray-500">
                                            {plan.period}
                                        </span>
                                    </p>
                                    <ul className="mt-6 space-y-4">
                                        {plan.features.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start"
                                            >
                                                <div className="flex-shrink-0">
                                                    <svg
                                                        className="h-6 w-6 text-green-500"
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
                                                </div>
                                                <p className="ml-3 text-sm text-gray-700">
                                                    {feature}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-8">
                                        <button
                                            className={`w-full px-4 py-2 text-base font-medium rounded-md ${
                                                plan.popular
                                                    ? "bg-blue-600 text-white hover:bg-blue-700"
                                                    : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                                            }`}
                                        >
                                            {plan.buttonText}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Clients Section */}
            <section id="clients" className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Trusted by Industry Leaders
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            Join hundreds of companies that trust EDGE
                            Communications
                        </p>
                    </div>

                    <div className="mt-12">
                        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
                            {clients.map((client, index) => (
                                <div
                                    key={index}
                                    className="col-span-1 flex justify-center items-center"
                                >
                                    <div className="text-center">
                                        <div className="bg-white p-4 rounded-lg shadow-md">
                                            <div className="h-20 flex items-center justify-center">
                                                <div className="text-gray-800 font-bold">
                                                    {client.name}
                                                </div>
                                            </div>
                                            <div className="mt-2 text-sm text-gray-500">
                                                {client.industry}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Integrations Section */}
            <section id="integrations" className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Easy Integration
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            Comprehensive SDKs and documentation for all major
                            platforms
                        </p>
                    </div>

                    <div className="mt-12">
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                            {integrations.map((tech, index) => (
                                <div
                                    key={index}
                                    className="col-span-1 flex justify-center py-4 px-4 bg-gray-50 rounded-lg"
                                >
                                    <span className="text-lg font-medium text-gray-700">
                                        {tech}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Code Snippet Example */}
                        <div className="mt-12 bg-gray-900 rounded-lg p-6">
                            <div className="text-white mb-4">
                                Example: Send SMS with our API
                            </div>
                            <pre className="text-gray-300 text-sm overflow-x-auto">
                                {`// PHP Example
use App\Channels\SmsChannel;
use App\DTOs\MessageDTO;

$message = new MessageDTO([
    'to' => '260950003929',
    'body' => 'Your verification code is 123456',
    'from' => 'EDGE',
    'channel' => 'sms'
]);

$smsChannel = new SmsChannel();
$result = $smsChannel->send($message);

// Returns: {'success': true, 'message_id': 'msg_12345'}`}
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Get in Touch
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            Ready to transform your communications? Contact us
                            today.
                        </p>
                    </div>

                    <div className="mt-12 max-w-lg mx-auto">
                        <form
                            onSubmit={handleSubmit}
                            className="grid grid-cols-1 gap-6"
                        >
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={contactForm.name}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    value={contactForm.email}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="company"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Company
                                </label>
                                <input
                                    type="text"
                                    name="company"
                                    id="company"
                                    value={contactForm.company}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="plan"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Interested Plan
                                </label>
                                <select
                                    name="plan"
                                    id="plan"
                                    value={contactForm.plan}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="starter">
                                        Starter ($49/month)
                                    </option>
                                    <option value="growth">
                                        Growth ($149/month)
                                    </option>
                                    <option value="enterprise">
                                        Enterprise ($499/month)
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows="4"
                                    value={contactForm.message}
                                    onChange={handleChange}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-800">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <span className="text-2xl font-bold text-white">
                                EDGE
                            </span>
                            <span className="text-2xl font-bold text-blue-400 ml-1">
                                Communications
                            </span>
                            <p className="mt-4 text-gray-400">
                                Engineering Digital Growth and Excellence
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
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        Pricing
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        API Docs
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white"
                                    >
                                        SDKs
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
                                        About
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
                                Contact
                            </h3>
                            <ul className="mt-4 space-y-2">
                                <li className="text-base text-gray-300">
                                    support@edgecomms.com
                                </li>
                                <li className="text-base text-gray-300">
                                    +260 123 456 789
                                </li>
                                <li className="text-base text-gray-300">
                                    Lusaka, Zambia
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 border-t border-gray-700 pt-8">
                        <p className="text-base text-gray-400 text-center">
                            &copy; {new Date().getFullYear()} EDGE
                            Communications. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}
