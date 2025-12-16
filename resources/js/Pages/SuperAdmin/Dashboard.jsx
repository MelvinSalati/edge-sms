import { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

// Modal Components
const AddTenantModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        plan: "basic",
        status: "active",
        max_devices: 1,
    });

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                <div
                    className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
                    onClick={onClose}
                ></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen">
                    &#8203;
                </span>
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                    <div className="px-6 pt-6 pb-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Add New Tenant
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                            Create a new tenant account with their subscription
                            plan
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tenant Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter tenant name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            email: e.target.value,
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="tenant@example.com"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Plan
                                    </label>
                                    <select
                                        value={formData.plan}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                plan: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="basic">Basic</option>
                                        <option value="pro">Pro</option>
                                        <option value="enterprise">
                                            Enterprise
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Max Devices
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="100"
                                        value={formData.max_devices}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                max_devices: parseInt(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => {
                                onSubmit(formData);
                                setFormData({
                                    name: "",
                                    email: "",
                                    plan: "basic",
                                    status: "active",
                                    max_devices: 1,
                                });
                            }}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Create Tenant
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AddDeviceModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: "",
        type: "android",
        imei: "",
        phone_number: "",
        tenant_id: "",
    });

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                <div
                    className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
                    onClick={onClose}
                ></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen">
                    &#8203;
                </span>
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                    <div className="px-6 pt-6 pb-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Register New Device
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                            Add a new SMS gateway device to the system
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Device Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="e.g., Samsung Galaxy S21"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Device Type
                                    </label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                type: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="android">Android</option>
                                        <option value="ios">iOS</option>
                                        <option value="modem">4G Modem</option>
                                        <option value="gateway">
                                            SMS Gateway
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone_number}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                phone_number: e.target.value,
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="+1234567890"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    IMEI/Serial Number
                                </label>
                                <input
                                    type="text"
                                    value={formData.imei}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            imei: e.target.value,
                                        })
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Enter IMEI or serial number"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="px-6 py-4 bg-gray-50 flex justify-end space-x-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => {
                                onSubmit(formData);
                                setFormData({
                                    name: "",
                                    type: "android",
                                    imei: "",
                                    phone_number: "",
                                    tenant_id: "",
                                });
                            }}
                            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            Register Device
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Custom Tooltip for Charts
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                <p className="font-medium text-gray-900">{label}</p>
                {payload.map((entry, index) => (
                    <p
                        key={index}
                        className="text-sm"
                        style={{ color: entry.color }}
                    >
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function SuperAdminDashboard({
    stats,
    recentTenants,
    recentMessages,
    systemHealth,
}) {
    const [showTenantModal, setShowTenantModal] = useState(false);
    const [showDeviceModal, setShowDeviceModal] = useState(false);
    const [selectedMetric, setSelectedMetric] = useState("messages");

    // Sample chart data
    const messageTrendData = [
        { date: "Mon", messages: 4500, delivered: 4200 },
        { date: "Tue", messages: 5200, delivered: 4900 },
        { date: "Wed", messages: 4800, delivered: 4500 },
        { date: "Thu", messages: 5800, delivered: 5500 },
        { date: "Fri", messages: 6200, delivered: 5900 },
        { date: "Sat", messages: 5100, delivered: 4800 },
        { date: "Sun", messages: 4700, delivered: 4400 },
    ];

    const revenueData = [
        { month: "Jan", revenue: 4200 },
        { month: "Feb", revenue: 5200 },
        { month: "Mar", revenue: 3800 },
        { month: "Apr", revenue: 6100 },
        { month: "May", revenue: 4900 },
        { month: "Jun", revenue: 7200 },
    ];

    const deviceDistributionData = [
        { name: "Android", value: 65, color: "#4CAF50" },
        { name: "iOS", value: 20, color: "#2196F3" },
        { name: "Modem", value: 10, color: "#FF9800" },
        { name: "Gateway", value: 5, color: "#9C27B0" },
    ];

    const channelData = [
        { channel: "SMS", count: 15000, color: "#10B981" },
        { channel: "WhatsApp", count: 8500, color: "#3B82F6" },
        { channel: "Email", count: 3200, color: "#8B5CF6" },
        { channel: "Push", count: 1800, color: "#F59E0B" },
    ];

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

    const handleAddTenant = (data) => {
        console.log("Adding tenant:", data);
        setShowTenantModal(false);
        // Add your API call here
    };

    const handleAddDevice = (data) => {
        console.log("Adding device:", data);
        setShowDeviceModal(false);
        // Add your API call here
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-900">
                            Super Admin Dashboard
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Overview of your SMS gateway platform
                        </p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-600">
                            Last updated: Just now
                        </span>
                        <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg">
                            Refresh Dashboard
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Super Admin Dashboard" />

            {/* Modals */}
            <AddTenantModal
                isOpen={showTenantModal}
                onClose={() => setShowTenantModal(false)}
                onSubmit={handleAddTenant}
            />

            <AddDeviceModal
                isOpen={showDeviceModal}
                onClose={() => setShowDeviceModal(false)}
                onSubmit={handleAddDevice}
            />

            {/* Stats Grid with Gradient Backgrounds */}
            <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 border border-blue-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-blue-700">
                                Total Tenants
                            </p>
                            <p className="mt-2 text-3xl font-bold text-gray-900">
                                {stats.total_tenants}
                            </p>
                        </div>
                        <div className="p-3 bg-white rounded-xl shadow-sm">
                            <div className="text-2xl text-blue-600">👥</div>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-blue-200">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-green-700 font-medium bg-green-50 px-2 py-1 rounded-full">
                                {stats.active_tenants} active
                            </span>
                            <span className="text-red-700 font-medium bg-red-50 px-2 py-1 rounded-full">
                                {stats.suspended_tenants} suspended
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-6 border border-green-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-green-700">
                                Active Devices
                            </p>
                            <p className="mt-2 text-3xl font-bold text-gray-900">
                                {stats.active_devices}
                            </p>
                        </div>
                        <div className="p-3 bg-white rounded-xl shadow-sm">
                            <div className="text-2xl text-green-600">📱</div>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-green-200">
                        <div className="text-sm text-green-800">
                            <span className="font-medium">
                                {stats.total_devices}
                            </span>{" "}
                            total devices registered
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg p-6 border border-purple-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-purple-700">
                                Messages Today
                            </p>
                            <p className="mt-2 text-3xl font-bold text-gray-900">
                                {stats.messages_today}
                            </p>
                        </div>
                        <div className="p-3 bg-white rounded-xl shadow-sm">
                            <div className="text-2xl text-purple-600">📤</div>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-purple-200">
                        <div className="text-sm text-purple-800">
                            <span className="font-medium">
                                {stats.messages_month}
                            </span>{" "}
                            this month
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl shadow-lg p-6 border border-yellow-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-yellow-700">
                                Revenue Today
                            </p>
                            <p className="mt-2 text-3xl font-bold text-gray-900">
                                ${parseFloat(stats.revenue_today).toFixed(2)}
                            </p>
                        </div>
                        <div className="p-3 bg-white rounded-xl shadow-sm">
                            <div className="text-2xl text-yellow-600">💰</div>
                        </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-yellow-200">
                        <div className="text-sm text-yellow-800">
                            ${parseFloat(stats.revenue_month).toFixed(2)} this
                            month
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Performance Metrics
                    </h3>
                    <div className="flex space-x-2">
                        {["messages", "revenue", "devices", "channels"].map(
                            (metric) => (
                                <button
                                    key={metric}
                                    onClick={() => setSelectedMetric(metric)}
                                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                                        selectedMetric === metric
                                            ? "bg-blue-600 text-white shadow-md"
                                            : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                                    }`}
                                >
                                    {metric.charAt(0).toUpperCase() +
                                        metric.slice(1)}
                                </button>
                            )
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Line Chart */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <h4 className="font-semibold text-gray-900 mb-4">
                            Message Trends (Last 7 Days)
                        </h4>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={messageTrendData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#f0f0f0"
                                    />
                                    <XAxis dataKey="date" stroke="#666" />
                                    <YAxis stroke="#666" />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="messages"
                                        stroke="#3B82F6"
                                        strokeWidth={3}
                                        dot={{
                                            stroke: "#3B82F6",
                                            strokeWidth: 2,
                                            r: 4,
                                        }}
                                        activeDot={{ r: 6 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="delivered"
                                        stroke="#10B981"
                                        strokeWidth={3}
                                        dot={{
                                            stroke: "#10B981",
                                            strokeWidth: 2,
                                            r: 4,
                                        }}
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Pie Chart */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <h4 className="font-semibold text-gray-900 mb-4">
                            Device Distribution
                        </h4>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={deviceDistributionData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) =>
                                            `${name}: ${(percent * 100).toFixed(
                                                0
                                            )}%`
                                        }
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {deviceDistributionData.map(
                                            (entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={entry.color}
                                                />
                                            )
                                        )}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            {/* System Health with Visual Indicators */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    System Health Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Object.entries(systemHealth).map(([key, health]) => (
                        <div
                            key={key}
                            className="bg-white rounded-xl shadow p-4 hover:shadow-md transition-shadow duration-200"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-900 capitalize">
                                    {key.replace("_", " ")}
                                </span>
                                <div className="flex items-center space-x-1">
                                    <div
                                        className={`w-3 h-3 rounded-full animate-pulse ${
                                            health.status === "operational" ||
                                            health.status === "connected" ||
                                            health.status === "running" ||
                                            health.status === "healthy"
                                                ? "bg-green-500"
                                                : health.status === "warning"
                                                ? "bg-yellow-500"
                                                : "bg-red-500"
                                        }`}
                                    ></div>
                                    <span className="text-xs text-gray-500 capitalize">
                                        {health.status}
                                    </span>
                                </div>
                            </div>
                            <div className="text-xs text-gray-600 space-y-1">
                                {key === "api_status" && (
                                    <>
                                        <div className="flex justify-between">
                                            <span>Response:</span>
                                            <span className="font-medium">
                                                {health.response_time}ms
                                            </span>
                                        </div>
                                        <div className="text-gray-500">
                                            Last check: {health.last_check}
                                        </div>
                                    </>
                                )}
                                {key === "storage_status" && (
                                    <>
                                        <div className="flex justify-between">
                                            <span>Used:</span>
                                            <span className="font-medium">
                                                {health.used}
                                            </span>
                                        </div>
                                        <div className="mt-2">
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className={`h-2 rounded-full transition-all duration-500 ${
                                                        health.percentage < 70
                                                            ? "bg-green-500"
                                                            : health.percentage <
                                                              90
                                                            ? "bg-yellow-500"
                                                            : "bg-red-500"
                                                    }`}
                                                    style={{
                                                        width: `${health.percentage}%`,
                                                    }}
                                                ></div>
                                            </div>
                                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                                <span>
                                                    {health.percentage}% used
                                                </span>
                                                <span>{health.free} free</span>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Recent Tenants */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Recent Tenants
                            </h3>
                            <button
                                onClick={() => setShowTenantModal(true)}
                                className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors duration-200"
                            >
                                + Add Tenant
                            </button>
                        </div>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {recentTenants.map((tenant) => (
                            <div
                                key={tenant.id}
                                className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mr-3">
                                                <span className="text-blue-600 font-semibold">
                                                    {tenant.name.charAt(0)}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {tenant.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {tenant.email}
                                                </p>
                                            </div>
                                            <span
                                                className={`ml-2 px-2 py-1 text-xs rounded-full font-medium ${
                                                    tenant.status === "active"
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-red-100 text-red-800"
                                                }`}
                                            >
                                                {tenant.status}
                                            </span>
                                        </div>
                                        <div className="mt-2 flex items-center text-sm text-gray-500">
                                            <span>
                                                Created {tenant.created_at}
                                            </span>
                                            <span className="mx-2">•</span>
                                            <span>
                                                {tenant.messages_today} messages
                                                today
                                            </span>
                                        </div>
                                    </div>
                                    <div className="ml-4 flex-shrink-0">
                                        <Link
                                            href={route(
                                                "superadmin.tenants.show",
                                                tenant.id
                                            )}
                                            className="text-sm font-medium text-blue-600 hover:text-blue-500"
                                        >
                                            View →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Messages */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Recent Messages
                            </h3>
                            <Link
                                href={route("superadmin.messages.index")}
                                className="text-sm font-medium text-blue-600 hover:text-blue-500"
                            >
                                View all
                            </Link>
                        </div>
                    </div>
                    <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                        {recentMessages.map((message) => (
                            <div
                                key={message.id}
                                className="px-6 py-4 hover:bg-gray-50 transition-colors duration-150"
                            >
                                <div className="flex items-start">
                                    <div
                                        className={`w-2 h-2 rounded-full mt-2 mr-3 ${
                                            message.status === "delivered"
                                                ? "bg-green-500"
                                                : message.status === "sent"
                                                ? "bg-blue-500"
                                                : message.status === "failed"
                                                ? "bg-red-500"
                                                : "bg-yellow-500"
                                        }`}
                                    ></div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900">
                                            {message.body}
                                        </p>
                                        <div className="mt-2 flex flex-wrap items-center gap-2">
                                            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-800 rounded font-medium">
                                                {message.channel}
                                            </span>
                                            <span
                                                className={`text-xs px-2 py-1 rounded font-medium ${
                                                    message.status ===
                                                    "delivered"
                                                        ? "bg-green-100 text-green-800"
                                                        : message.status ===
                                                          "sent"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : message.status ===
                                                          "failed"
                                                        ? "bg-red-100 text-red-800"
                                                        : "bg-yellow-100 text-yellow-800"
                                                }`}
                                            >
                                                {message.status}
                                            </span>
                                            <span className="text-xs text-gray-600 font-medium">
                                                ${message.cost}
                                            </span>
                                        </div>
                                        <div className="mt-2 flex items-center text-xs text-gray-500">
                                            <span className="truncate">
                                                {message.from} → {message.to}
                                            </span>
                                            <span className="mx-2">•</span>
                                            <span>{message.tenant_name}</span>
                                            <span className="mx-2">•</span>
                                            <span>{message.created_at}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions with Hover Effects */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                        onClick={() => setShowTenantModal(true)}
                        className="group bg-white rounded-2xl shadow p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-left"
                    >
                        <div className="flex items-center mb-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
                                <div className="text-2xl text-blue-600">➕</div>
                            </div>
                            <div className="ml-4">
                                <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                                    Add New Tenant
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">
                                    Create a new tenant account
                                </p>
                            </div>
                        </div>
                        <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                            Click to open modal
                        </div>
                    </button>

                    <button
                        onClick={() => setShowDeviceModal(true)}
                        className="group bg-white rounded-2xl shadow p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-left"
                    >
                        <div className="flex items-center mb-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-green-100 to-green-200 group-hover:from-green-200 group-hover:to-green-300 transition-all duration-300">
                                <div className="text-2xl text-green-600">
                                    📱
                                </div>
                            </div>
                            <div className="ml-4">
                                <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                                    Add Device
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">
                                    Register a new SMS gateway device
                                </p>
                            </div>
                        </div>
                        <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                            Click to open modal
                        </div>
                    </button>

                    <Link
                        href={route("superadmin.settings.index")}
                        className="group bg-white rounded-2xl shadow p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                        <div className="flex items-center mb-4">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 group-hover:from-purple-200 group-hover:to-purple-300 transition-all duration-300">
                                <div className="text-2xl text-purple-600">
                                    ⚙️
                                </div>
                            </div>
                            <div className="ml-4">
                                <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                                    System Settings
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">
                                    Configure system parameters
                                </p>
                            </div>
                        </div>
                        <div className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                            Advanced configuration
                        </div>
                    </Link>
                </div>
            </div>

            {/* Additional Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">
                        Monthly Revenue Trend
                    </h4>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#f0f0f0"
                                />
                                <XAxis dataKey="month" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    content={<CustomTooltip />}
                                    formatter={(value) => [
                                        `$${value}`,
                                        "Revenue",
                                    ]}
                                />
                                <Bar
                                    dataKey="revenue"
                                    fill="#F59E0B"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Channel Distribution */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">
                        Message Channel Distribution
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                        {channelData.map((channel, index) => (
                            <div
                                key={index}
                                className="flex items-center p-4 bg-gray-50 rounded-lg"
                            >
                                <div
                                    className="w-3 h-3 rounded-full mr-3"
                                    style={{ backgroundColor: channel.color }}
                                ></div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <span className="font-medium text-gray-900">
                                            {channel.channel}
                                        </span>
                                        <span className="font-bold text-gray-900">
                                            {channel.count.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="h-2 rounded-full"
                                            style={{
                                                width: `${
                                                    (channel.count / 28500) *
                                                    100
                                                }%`,
                                                backgroundColor: channel.color,
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
