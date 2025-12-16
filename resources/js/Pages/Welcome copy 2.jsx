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
            logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=80&q=80",
            industry: "IT Solutions",
        },
        {
            name: "LifeSpot Technologies",
            logo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=80&q=80",
            industry: "Healthcare Tech",
        },
        {
            name: "EcoBank Zambia",
            logo: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=80&q=80",
            industry: "Banking",
        },
        {
            name: "ZamMobile",
            logo: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=80&q=80",
            industry: "Telecom",
        },
        {
            name: "FarmFresh Zambia",
            logo: "https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=80&q=80",
            industry: "Agriculture",
        },
        {
            name: "LearnSmart Academy",
            logo: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=80&q=80",
            industry: "Education",
        },
    ];

    const features = [
        {
            icon: "📱",
            title: "Multi-Channel Support",
            description:
                "Send messages via SMS, WhatsApp, and Telegram from a single platform.",
            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "📊",
            title: "Real-time Analytics",
            description:
                "Track delivery rates, engagement, and performance across all channels.",
            image: "https://images.unsplash.com/photo-1551836026-d5c2e0c49b61?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "🔧",
            title: "API Integration",
            description:
                "Easy-to-use REST API with comprehensive documentation and SDKs.",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "👥",
            title: "Multi-Tenant Architecture",
            description:
                "Manage multiple clients or departments with isolated data and billing.",
            image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "⚡",
            title: "High Performance",
            description:
                "Send millions of messages with 99.9% uptime and low latency.",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
        },
        {
            icon: "🔒",
            title: "Enterprise Security",
            description:
                "End-to-end encryption, GDPR compliance, and SOC2 certification.",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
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

    // Modern African women images with phones
    const heroImages = [
        "https://images.unsplash.com/photo-1564460576398-e7b9cbe71519?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        "https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
        "https://images.unsplash.com/photo-1590650213165-c1f7771f4d73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80",
    ];

    const testimonialImages = [
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80",
    ];

    return (
        <>
            <Head title="EDGE Communications - Multi-Channel Messaging Platform" />

            {/* Navigation */}
            <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50">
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
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Features
                                </a>
                                <a
                                    href="#pricing"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Pricing
                                </a>
                                <a
                                    href="#clients"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Clients
                                </a>
                                <a
                                    href="#integrations"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Integrations
                                </a>
                                <a
                                    href="#testimonials"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Testimonials
                                </a>
                                <a
                                    href="#contact"
                                    className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>
                        <div className="flex items-center">
                            {auth.user ? (
                                <Link
                                    href={route("dashboard")}
                                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link
                                        href={route("login")}
                                        className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href={route("register")}
                                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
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
            <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-0"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="relative pb-8 sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                                    <span className="block">Connect with</span>
                                    <span className="block text-blue-200">
                                        Confidence & Style
                                    </span>
                                </h1>
                                <p className="mt-3 text-base text-blue-100 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Modern communication solutions powered by
                                    African innovation. Send SMS, WhatsApp, and
                                    Telegram messages from a single, elegant
                                    platform.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow-lg">
                                        <Link
                                            href={route("register")}
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 md:py-4 md:text-lg md:px-10 transform hover:-translate-y-1 transition-all duration-200"
                                        >
                                            Start Free Trial
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <a
                                            href="#demo"
                                            className="w-full flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-white bg-transparent hover:bg-white/10 md:py-4 md:text-lg md:px-10 transform hover:-translate-y-1 transition-all duration-200"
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
                        className="h-56 w-full object-cover object-center sm:h-72 md:h-96 lg:w-full lg:h-full"
                        src={heroImages[0]}
                        alt="Modern African woman smiling while using smartphone"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 to-transparent lg:hidden"></div>
                </div>
            </div>

            {/* Testimonials Section - New */}
            <section
                id="testimonials"
                className="py-12 bg-gradient-to-br from-gray-50 to-white"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Loved by Modern African Businesses
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            See how innovative companies are transforming their
                            communications
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                        {testimonialImages.map((img, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-[1.02] transition-all duration-300"
                            >
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={img}
                                        alt={`Happy African professional ${
                                            index + 1
                                        }`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center mb-4">
                                        <div className="flex items-center">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <svg
                                                    key={star}
                                                    className="h-5 w-5 text-yellow-400"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-600 italic">
                                        "EDGE transformed how we connect with
                                        our customers. The platform's elegance
                                        matches its powerful features."
                                    </p>
                                    <div className="mt-4 flex items-center">
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Sarah K.
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Marketing Director
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section - Enhanced with Images */}
            <section
                id="features"
                className="py-12 bg-gradient-to-b from-white to-gray-50"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
                            Modern Features
                        </h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Designed for Today's Communication Needs
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            A platform that combines power with elegance
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="group bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300"
                                >
                                    <div className="h-48 overflow-hidden">
                                        <img
                                            src={feature.image}
                                            alt={feature.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <div className="inline-flex items-center justify-center p-3 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg">
                                                <span className="text-2xl">
                                                    {feature.icon}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 tracking-tight">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-3 text-base text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Image Banner Section */}
            <div className="relative h-96 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1590650213165-c1f7771f4d73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
                    alt="African woman smiling with modern smartphone in stylish setting"
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/70 to-purple-600/70 flex items-center">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Communication with African Elegance
                        </h2>
                        <p className="mt-4 text-xl max-w-2xl">
                            Built in Africa, for the world. Experience
                            communication solutions that understand your market.
                        </p>
                    </div>
                </div>
            </div>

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
                                className={`rounded-xl shadow-lg overflow-hidden transform hover:scale-[1.02] transition-all duration-300 ${
                                    plan.popular
                                        ? "ring-2 ring-blue-500 border-blue-500"
                                        : "border border-gray-200"
                                }`}
                            >
                                {plan.popular && (
                                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white text-center">
                                        <span className="font-semibold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {plan.name}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        {plan.description}
                                    </p>
                                    <p className="mt-6">
                                        <span className="text-4xl font-bold text-gray-900">
                                            {plan.price}
                                        </span>
                                        <span className="text-base font-medium text-gray-500">
                                            {plan.period}
                                        </span>
                                    </p>
                                    <ul className="mt-6 space-y-3">
                                        {plan.features.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start"
                                            >
                                                <div className="flex-shrink-0">
                                                    <svg
                                                        className="h-5 w-5 text-green-500"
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
                                            className={`w-full px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                                                plan.popular
                                                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-md"
                                                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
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
            <section
                id="clients"
                className="py-12 bg-gradient-to-br from-gray-50 to-white"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Trusted by Industry Leaders
                        </h2>
                        <p className="mt-4 text-xl text-gray-600">
                            Join hundreds of innovative companies across Africa
                        </p>
                    </div>

                    <div className="mt-12">
                        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
                            {clients.map((client, index) => (
                                <div
                                    key={index}
                                    className="col-span-1 flex justify-center items-center transform hover:scale-110 transition-all duration-300"
                                >
                                    <div className="text-center">
                                        <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                                            <div className="h-20 flex items-center justify-center">
                                                <img
                                                    src={client.logo}
                                                    alt={client.name}
                                                    className="max-h-12 object-contain"
                                                />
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
                                    className="col-span-1 flex justify-center py-4 px-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    <span className="text-lg font-medium text-gray-700">
                                        {tech}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Code Snippet Example */}
                        <div className="mt-12 bg-gradient-to-r from-gray-900 to-black rounded-xl p-8 shadow-2xl">
                            <div className="text-white mb-4 flex items-center">
                                <div className="flex space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <span className="ml-4 font-mono text-sm">
                                    Example: Send SMS with our API
                                </span>
                            </div>
                            <pre className="text-gray-300 text-sm overflow-x-auto font-mono">
                                {`// PHP Example
use App\\Channels\\SmsChannel;
use App\\DTOs\\MessageDTO;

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
            <section
                id="contact"
                className="py-12 bg-gradient-to-br from-blue-50 to-purple-50"
            >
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

                    <div className="mt-12 grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        <div className="relative rounded-xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80"
                                alt="Professional African woman ready to help with communication solutions"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-600/70 to-transparent flex items-end">
                                <div className="p-8 text-white">
                                    <h3 className="text-2xl font-bold">
                                        Let's Build Together
                                    </h3>
                                    <p className="mt-2">
                                        Our team is ready to help you succeed
                                    </p>
                                </div>
                            </div>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 bg-white p-8 rounded-xl shadow-xl"
                        >
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
                                        className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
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
                                        className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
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
                                        className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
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
                                        className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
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
                                    className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                                    required
                                />
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:-translate-y-0.5"
                                >
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gradient-to-r from-gray-900 to-black">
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
                            <div className="mt-4 flex space-x-4">
                                {[
                                    "twitter",
                                    "linkedin",
                                    "instagram",
                                    "facebook",
                                ].map((social) => (
                                    <a
                                        key={social}
                                        href="#"
                                        className="text-gray-400 hover:text-white transition-colors duration-200"
                                    >
                                        <span className="sr-only">
                                            {social}
                                        </span>
                                        <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                                            {social.charAt(0).toUpperCase()}
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                                Product
                            </h3>
                            <ul className="mt-4 space-y-2">
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                                    >
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                                    >
                                        Pricing
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                                    >
                                        API Docs
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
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
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                                    >
                                        About
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                                    >
                                        Blog
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                                    >
                                        Careers
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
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
                                    ✉️ support@edgecomms.com
                                </li>
                                <li className="text-base text-gray-300">
                                    📞 +260 123 456 789
                                </li>
                                <li className="text-base text-gray-300">
                                    📍 Lusaka, Zambia
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 border-t border-gray-800 pt-8">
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
