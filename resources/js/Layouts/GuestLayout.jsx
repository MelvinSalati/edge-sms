// Layouts/GuestLayout.jsx
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center bg-gradient-to-br from-blue-50 to-gray-100">
            <div className="w-full  shadow-2xl rounded-2xl overflow-hidden">
                {/* <div className="flex justify-center mb-6">
                    <Link href="/">
                        <div className="flex items-center space-x-2">
                            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-3">
                                <span className="text-2xl font-bold">E</span>
                            </div>
                            <div>
                                <span className="text-3xl font-bold text-gray-900">
                                    EDGE
                                </span>
                                <span className="text-3xl font-bold text-blue-600 ml-1">
                                    Comms
                                </span>
                            </div>
                        </div>
                    </Link>
                </div> */}

                {children}
            </div>
        </div>
    );
}
