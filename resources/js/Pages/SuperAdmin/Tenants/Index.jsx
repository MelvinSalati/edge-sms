// resources/js/Pages/SuperAdmin/Tenants/Index.jsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function TenantsIndex({ tenants, filters, stats }) {
    const { url } = usePage();

    const [selectedTenants, setSelectedTenants] = useState([]);
    const [showFilters, setShowFilters] = useState(false);

    const handleSearch = (value) => {
        router.get(
            url,
            { ...filters, search: value },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const handleFilter = (key, value) => {
        router.get(
            url,
            { ...filters, [key]: value },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const handleSort = (column) => {
        router.get(
            url,
            {
                ...filters,
                sort: column,
                direction:
                    filters.sort === column && filters.direction === "asc"
                        ? "desc"
                        : "asc",
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const handleBulkAction = (action) => {
        if (selectedTenants.length === 0) return;

        if (action === "suspend") {
            if (confirm(`Suspend ${selectedTenants.length} tenant(s)?`)) {
                router.post(route("superadmin.tenants.bulk-suspend"), {
                    tenants: selectedTenants,
                });
            }
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-900">
                            Tenant Management
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            Manage all tenants and their accounts
                        </p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Link
                            href={route("superadmin.tenants.create")}
                            className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700"
                        >
                            + Add Tenant
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Tenants" />

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm font-medium text-gray-600">
                        Total Tenants
                    </div>
                    <div className="mt-2 text-2xl font-bold text-gray-900">
                        {stats.total}
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm font-medium text-gray-600">
                        Active Tenants
                    </div>
                    <div className="mt-2 text-2xl font-bold text-green-600">
                        {stats.active}
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="text-sm font-medium text-gray-600">
                        Suspended Tenants
                    </div>
                    <div className="mt-2 text-2xl font-bold text-red-600">
                        {stats.suspended}
                    </div>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-lg shadow mb-6">
                <div className="p-4 border-b border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg
                                        className="h-5 w-5 text-gray-400"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Search tenants..."
                                    defaultValue={filters.search}
                                    onChange={(e) =>
                                        handleSearch(e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-3">
                            <select
                                className="block w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                value={filters.status || "all"}
                                onChange={(e) =>
                                    handleFilter("status", e.target.value)
                                }
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="suspended">Suspended</option>
                            </select>

                            <select
                                className="block w-full border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                                value={filters.plan || "all"}
                                onChange={(e) =>
                                    handleFilter("plan", e.target.value)
                                }
                            >
                                <option value="all">All Plans</option>
                                {stats.plans.map((plan) => (
                                    <option key={plan} value={plan}>
                                        {plan}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                More Filters
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tenants Table */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    <input
                                        type="checkbox"
                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedTenants(
                                                    tenants.data.map(
                                                        (t) => t.id
                                                    )
                                                );
                                            } else {
                                                setSelectedTenants([]);
                                            }
                                        }}
                                    />
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort("name")}
                                >
                                    <div className="flex items-center">
                                        Name
                                        {filters.sort === "name" && (
                                            <span className="ml-1">
                                                {filters.direction === "asc"
                                                    ? "↑"
                                                    : "↓"}
                                            </span>
                                        )}
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Plan
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Messages
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Devices
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Created
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tenants.data.map((tenant) => (
                                <tr
                                    key={tenant.id}
                                    className="hover:bg-gray-50"
                                >
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            checked={selectedTenants.includes(
                                                tenant.id
                                            )}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedTenants([
                                                        ...selectedTenants,
                                                        tenant.id,
                                                    ]);
                                                } else {
                                                    setSelectedTenants(
                                                        selectedTenants.filter(
                                                            (id) =>
                                                                id !== tenant.id
                                                        )
                                                    );
                                                }
                                            }}
                                        />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                                <span className="text-blue-600 font-semibold">
                                                    {tenant.name
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </span>
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {tenant.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {tenant.slug}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                            {tenant.plan || "N/A"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {tenant.messages_count}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {tenant.devices_count}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span
                                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                tenant.status === "active"
                                                    ? "bg-green-100 text-green-800"
                                                    : "bg-red-100 text-red-800"
                                            }`}
                                        >
                                            {tenant.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {tenant.created_at}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center space-x-2">
                                            <Link
                                                href={route(
                                                    "superadmin.tenants.show",
                                                    tenant.id
                                                )}
                                                className="text-blue-600 hover:text-blue-900"
                                            >
                                                View
                                            </Link>
                                            <Link
                                                href={route(
                                                    "superadmin.tenants.edit",
                                                    tenant.id
                                                )}
                                                className="text-green-600 hover:text-green-900"
                                            >
                                                Edit
                                            </Link>
                                            <Link
                                                href={route(
                                                    "superadmin.tenants.usage",
                                                    tenant.id
                                                )}
                                                className="text-purple-600 hover:text-purple-900"
                                            >
                                                Usage
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {tenants.links && tenants.links.length > 3 && (
                    <div className="px-4 py-3 border-t border-gray-200 sm:px-6">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-700">
                                Showing{" "}
                                <span className="font-medium">
                                    {tenants.from}
                                </span>{" "}
                                to{" "}
                                <span className="font-medium">
                                    {tenants.to}
                                </span>{" "}
                                of{" "}
                                <span className="font-medium">
                                    {tenants.total}
                                </span>{" "}
                                results
                            </div>
                            <div className="flex space-x-2">
                                {tenants.links.map((link, index) => (
                                    <button
                                        key={index}
                                        onClick={() =>
                                            link.url && router.get(link.url)
                                        }
                                        className={`px-3 py-1 rounded-md text-sm font-medium ${
                                            link.active
                                                ? "bg-blue-600 text-white"
                                                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                                        } ${
                                            !link.url
                                                ? "opacity-50 cursor-not-allowed"
                                                : ""
                                        }`}
                                        disabled={!link.url}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Bulk Actions Bar */}
            {selectedTenants.length > 0 && (
                <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-gray-900">
                            {selectedTenants.length} tenant(s) selected
                        </span>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => handleBulkAction("suspend")}
                                className="px-3 py-1 text-sm font-medium text-red-600 hover:text-red-800"
                            >
                                Suspend
                            </button>
                            <button
                                onClick={() => setSelectedTenants([])}
                                className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-800"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
