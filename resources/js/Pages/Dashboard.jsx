// Pages/Tenant/Dashboard.jsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function TenantDashboard({ stats, recentMessages, tenant }) {
    const quickActions = [
        {
            title: "Send SMS",
            description: "Send an immediate SMS message",
            icon: "📱",
            href: route("tenant.messages.create", { channel: "sms" }),
            color: "from-blue-500 to-blue-600",
        },
        {
            title: "Send WhatsApp",
            description: "Send a WhatsApp message",
            icon: "💬",
            href: route("tenant.messages.create", { channel: "whatsapp" }),
            color: "from-green-500 to-green-600",
        },
        {
            title: "Send Telegram",
            description: "Send a Telegram message",
            icon: "✈️",
            href: route("tenant.messages.create", { channel: "telegram" }),
            color: "from-purple-500 to-purple-600",
        },
        {
            title: "Add Contact",
            description: "Add new contact to your list",
            icon: "👤",
            href: route("tenant.contacts.create"),
            color: "from-pink-500 to-pink-600",
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-900">
                            Welcome back, {tenant.name}
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Manage your communications and monitor activity
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span
                            className={`px-3 py-1 text-sm rounded-full ${
                                tenant.status === "active"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                            }`}
                        >
                            {tenant.status === "active"
                                ? "Active"
                                : "Suspended"}
                        </span>
                        <span className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                            Plan: {tenant.plan || "Starter"}
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            {/* Quick Stats */}
            <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">
                                Messages Sent
                            </p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats.messages_sent}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <span className="text-2xl">📤</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <div className="flex items-center text-sm text-gray-500">
                            <span className="text-green-600">
                                ↑ {stats.messages_growth}%
                            </span>
                            <span className="ml-2">from last month</span>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">
                                Contacts
                            </p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats.total_contacts}
                            </p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-lg">
                            <span className="text-2xl">👥</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <Link
                            href={route("tenant.contacts.index")}
                            className="text-sm font-medium text-green-600 hover:text-green-500"
                        >
                            Manage contacts →
                        </Link>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">
                                Active Devices
                            </p>
                            <p className="text-2xl font-bold text-gray-900">
                                {stats.active_devices}
                            </p>
                        </div>
                        <div className="p-3 bg-purple-100 rounded-lg">
                            <span className="text-2xl">📱</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <Link
                            href={route("tenant.devices.index")}
                            className="text-sm font-medium text-purple-600 hover:text-purple-500"
                        >
                            Manage devices →
                        </Link>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">
                                Credits Left
                            </p>
                            <p className="text-2xl font-bold text-gray-900">
                                ${stats.credits_remaining}
                            </p>
                        </div>
                        <div className="p-3 bg-yellow-100 rounded-lg">
                            <span className="text-2xl">💰</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <Link
                            href={route("tenant.billing")}
                            className="text-sm font-medium text-yellow-600 hover:text-yellow-500"
                        >
                            Add credits →
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Actions
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {quickActions.map((action, index) => (
                        <Link
                            key={index}
                            href={action.href}
                            className="group bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200"
                        >
                            <div className="flex items-center mb-4">
                                <div
                                    className={`p-3 rounded-lg bg-gradient-to-r ${action.color} text-white`}
                                >
                                    <span className="text-2xl">
                                        {action.icon}
                                    </span>
                                </div>
                            </div>
                            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                                {action.title}
                            </h4>
                            <p className="mt-2 text-sm text-gray-600">
                                {action.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent Messages & Activity */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Recent Messages */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Recent Messages
                        </h3>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {recentMessages.map((message) => (
                            <div
                                key={message.id}
                                className="p-4 hover:bg-gray-50"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">
                                            {message.body}
                                        </p>
                                        <div className="flex items-center mt-1 space-x-3">
                                            <span className="text-xs text-gray-500">
                                                {message.from} → {message.to}
                                            </span>
                                            <span
                                                className={`text-xs px-2 py-1 rounded ${
                                                    message.status ===
                                                    "delivered"
                                                        ? "bg-green-100 text-green-800"
                                                        : message.status ===
                                                          "sent"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-yellow-100 text-yellow-800"
                                                }`}
                                            >
                                                {message.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="ml-4 flex-shrink-0">
                                        <span className="text-xs text-gray-500">
                                            {message.time}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 bg-gray-50">
                        <Link
                            href={route("tenant.messages.index")}
                            className="text-sm font-medium text-blue-600 hover:text-blue-500"
                        >
                            View all messages →
                        </Link>
                    </div>
                </div>

                {/* Usage Summary */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Usage Summary
                    </h3>
                    <div className="space-y-4">
                        {stats.channel_usage.map((channel) => (
                            <div
                                key={channel.name}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center">
                                    <div className="p-2 rounded-lg bg-gray-100">
                                        <span className="text-lg">
                                            {channel.name === "SMS"
                                                ? "📱"
                                                : channel.name === "WhatsApp"
                                                ? "💬"
                                                : "✈️"}
                                        </span>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm font-medium text-gray-900">
                                            {channel.name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {channel.count} messages
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-gray-900">
                                        ${channel.cost}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        this month
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">
                                Monthly Total
                            </p>
                            <p className="text-lg font-bold text-gray-900">
                                ${stats.monthly_total}
                            </p>
                        </div>
                        <Link
                            href={route("tenant.billing")}
                            className="mt-4 w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                            View Detailed Billing
                        </Link>
                    </div>
                </div>
            </div>

            {/* System Status */}
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    System Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-2 text-sm font-medium text-gray-900">
                                SMS Gateway
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                            {stats.active_devices} devices online
                        </p>
                    </div>
                    <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-2 text-sm font-medium text-gray-900">
                                API
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                            Response time: 120ms
                        </p>
                    </div>
                    <div className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-2 text-sm font-medium text-gray-900">
                                Webhooks
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                            {stats.active_webhooks} active webhooks
                        </p>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
