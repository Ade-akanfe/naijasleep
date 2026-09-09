"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import {
    Users,
    CalendarCheck,
    UserCheck,
    TrendingUp,
    Stethoscope,
    MapPin,
    Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { format, subMonths, eachMonthOfInterval, isSameMonth } from "date-fns";

interface AnalyticsData {
    totalUsers: number;
    totalBookings: number;
    uniqueBookedUsers: number;
    clinicTypeBreakdown: {
        clinic: number;
        telemedicine: number;
    };
    monthlyTrends: { month: string; count: number }[];
}

interface DetailUser {
    id: string;
    full_name: string;
    email: string;
}

interface DetailBooking {
    id: string;
    start_time: string;
    clinic_type: string;
    booked_by: string;
    profiles: {
        full_name: string;
        email: string;
    } | null;
}

const ITEMS_PER_PAGE = 5;

const AnalyticsPage = () => {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeDetail, setActiveDetail] = useState<"users" | "bookings" | "booked_users" | null>(null);
    const [detailList, setDetailList] = useState<(DetailUser | DetailBooking)[]>([]);
    const [detailLoading, setDetailLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const supabase = createClient();

    const fetchAnalytics = useCallback(async () => {
        setLoading(true);

        // 1. Total Users
        const { count: userCount } = await supabase
            .from("profiles")
            .select("*", { count: "exact", head: true });

        // 2. All Bookings
        const { data: bookings, error: bookingsError } = await supabase
            .from("calendar_slots")
            .select("id, booked_by, clinic_type, start_time")
            .not("booked_by", "is", null);

        if (bookingsError) {
            console.error("Error fetching bookings for analytics:", bookingsError);
        }

        const bookingList = bookings || [];
        const totalBookings = bookingList.length;

        // 3. Unique Booked Users
        const uniqueUsers = new Set(bookingList.map(b => b.booked_by)).size;

        // 4. Clinic Type Breakdown
        const breakdown = bookingList.reduce(
            (acc, b) => {
                if (b.clinic_type === "clinic") acc.clinic++;
                else acc.telemedicine++;
                return acc;
            },
            { clinic: 0, telemedicine: 0 }
        );

        // 5. Monthly Trends (Last 6 months)
        const now = new Date();
        const sixMonthsAgo = subMonths(now, 5);
        const months = eachMonthOfInterval({ start: sixMonthsAgo, end: now });

        const trends = months.map(month => {
            const count = bookingList.filter(b => {
                if (!b.start_time) return false;
                const d = new Date(b.start_time);
                return !isNaN(d.getTime()) && isSameMonth(d, month);
            }).length;
            return {
                month: format(month, "MMM"),
                count
            };
        });

        setData({
            totalUsers: userCount || 0,
            totalBookings,
            uniqueBookedUsers: uniqueUsers,
            clinicTypeBreakdown: breakdown,
            monthlyTrends: trends
        });
        setLoading(false);
    }, [supabase]);

    const fetchDetails = useCallback(async (type: "users" | "bookings" | "booked_users", page: number) => {
        setDetailLoading(true);
        const start = (page - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE - 1;

        if (type === "users") {
            const { data, count } = await supabase
                .from("profiles")
                .select("id, full_name, email", { count: "exact" })
                .order("full_name", { ascending: true })
                .range(start, end);
            setDetailList((data as unknown as DetailUser[]) || []);
            setTotalItems(count || 0);
        } else if (type === "bookings") {
            const { data, count } = await supabase
                .from("calendar_slots")
                .select("id, start_time, clinic_type, booked_by, profiles!booked_by(full_name, email)", { count: "exact" })
                .not("booked_by", "is", null)
                .order("start_time", { ascending: false })
                .range(start, end);
            setDetailList((data as unknown as DetailBooking[]) || []);
            setTotalItems(count || 0);
        } else if (type === "booked_users") {
            // Get unique booked_by IDs first
            const { data: bookingData } = await supabase
                .from("calendar_slots")
                .select("booked_by")
                .not("booked_by", "is", null);

            const uniqueIds = Array.from(new Set(bookingData?.map(b => b.booked_by)));

            const { data, count } = await supabase
                .from("profiles")
                .select("id, full_name, email", { count: "exact" })
                .in("id", uniqueIds)
                .order("full_name", { ascending: true })
                .range(start, end);
            setDetailList((data as unknown as DetailUser[]) || []);
            setTotalItems(count || 0);
        }
        setDetailLoading(false);
    }, [supabase]);

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    useEffect(() => {
        if (activeDetail) {
            fetchDetails(activeDetail, currentPage);
        }
    }, [activeDetail, currentPage, fetchDetails]);

    if (loading || !data) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh]">
                <Loader2 className="animate-spin text-emerald-600 mb-4" size={48} />
                <p className="text-gray-500 font-medium">Gathering insights...</p>
            </div>
        );
    }

    const handleCardClick = (type: "users" | "bookings" | "booked_users") => {
        if (activeDetail === type) {
            setActiveDetail(null);
        } else {
            setActiveDetail(type);
            setCurrentPage(1);
        }
    };

    const stats = [
        { id: "users", label: "Total Registered Users", value: data.totalUsers, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
        { id: "bookings", label: "Total Bookings", value: data.totalBookings, icon: CalendarCheck, color: "text-emerald-600", bg: "bg-emerald-100" },
        { id: "booked_users", label: "Unique Booked Users", value: data.uniqueBookedUsers, icon: UserCheck, color: "text-green-600", bg: "bg-green-100" },
    ];

    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-gray-800">Admin Analytics</h1>
                <p className="text-gray-500 mt-1">Real-time engagement and booking data</p>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        onClick={() => handleCardClick(stat.id as "users" | "bookings" | "booked_users")}
                        className="cursor-pointer"
                    >
                        <Card className={`hover:shadow-md transition-all ${activeDetail === stat.id ? "ring-2 ring-purple-500 shadow-sm" : ""}`}>
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                                        <stat.icon className={stat.color} size={24} />
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
                {/* Conversion rate card (non-clickable) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 shadow-sm flex items-center justify-between"
                >
                    <div>
                        <p className="text-indigo-600 font-bold text-2xl">
                            {data.totalUsers > 0 ? ((data.uniqueBookedUsers / data.totalUsers) * 100).toFixed(1) : 0}%
                        </p>
                        <p className="text-indigo-500 text-sm font-medium uppercase tracking-wider">Conversion Rate</p>
                    </div>
                    <TrendingUp size={32} className="text-indigo-300" />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Booking Trends - Custom Chart */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <TrendingUp size={20} className="text-emerald-600" />
                                Monthly Trends
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-48 flex items-end justify-between gap-2 pt-4">
                                {data.monthlyTrends.map((trend, idx) => {
                                    const max = Math.max(...data.monthlyTrends.map(t => t.count), 1);
                                    const height = `${(trend.count / max) * 100}%`;
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                                            <div className="relative w-full flex justify-center items-end h-full px-1">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={{ height }}
                                                    transition={{ duration: 0.8, delay: 0.5 + (idx * 0.1) }}
                                                    className="w-full bg-emerald-500 rounded-t-sm group-hover:bg-emerald-600 transition-colors relative"
                                                >
                                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {trend.count}
                                                    </div>
                                                </motion.div>
                                            </div>
                                            <span className="text-[10px] font-medium text-gray-500 uppercase">{trend.month}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Breakdown Section */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Booking Distribution</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                        <MapPin size={14} className="text-blue-500" />
                                        <span>Physical Clinic</span>
                                    </div>
                                    <span className="font-bold">{data.clinicTypeBreakdown.clinic}</span>
                                </div>
                                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${data.totalBookings > 0 ? (data.clinicTypeBreakdown.clinic / data.totalBookings) * 100 : 0}%` }}
                                        transition={{ duration: 1, delay: 0.7 }}
                                        className="h-full bg-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                        <Stethoscope size={14} className="text-emerald-500" />
                                        <span>Telemedicine</span>
                                    </div>
                                    <span className="font-bold">{data.clinicTypeBreakdown.telemedicine}</span>
                                </div>
                                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${data.totalBookings > 0 ? (data.clinicTypeBreakdown.telemedicine / data.totalBookings) * 100 : 0}%` }}
                                        transition={{ duration: 1, delay: 0.8 }}
                                        className="h-full bg-emerald-500"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                        className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-5 text-white shadow-sm overflow-hidden relative"
                    >
                        <div className="relative z-10">
                            <h3 className="text-md font-bold mb-1">Insights 💡</h3>
                            <p className="text-xs text-emerald-100 leading-relaxed">
                                {data.uniqueBookedUsers < data.totalUsers / 2
                                    ? "A significant portion of your users haven't booked yet. Consider an engagement nudge!"
                                    : "Great engagement! More than half of your registered users have made a booking."}
                            </p>
                        </div>
                        <TrendingUp size={80} className="absolute -right-4 -bottom-4 opacity-10" />
                    </motion.div>
                </div>
            </div>

            {/* DRILL-DOWN CONTAINER */}
            <motion.div
                initial={false}
                animate={activeDetail ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                className="overflow-hidden"
            >
                {activeDetail && (
                    <Card className="border-t-4 border-t-purple-500">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="capitalize">{activeDetail.replace("_", " ")} Detail</CardTitle>
                                <p className="text-sm text-gray-500">Showing {detailList.length} of {totalItems} items</p>
                            </div>
                            <button
                                onClick={() => setActiveDetail(null)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                Close
                            </button>
                        </CardHeader>
                        <CardContent>
                            {detailLoading ? (
                                <div className="flex justify-center py-10">
                                    <Loader2 className="animate-spin text-emerald-500" />
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="overflow-x-auto rounded-lg border">
                                        <table className="w-full text-sm text-left text-gray-500">
                                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                                                <tr>
                                                    {activeDetail === "bookings" ? (
                                                        <>
                                                            <th className="px-6 py-3">Patient</th>
                                                            <th className="px-6 py-3">Time</th>
                                                            <th className="px-6 py-3">Type</th>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <th className="px-6 py-3">Name</th>
                                                            <th className="px-6 py-3">Email</th>
                                                        </>
                                                    )}
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y">
                                                {detailList.map((item, i) => {
                                                    const isBooking = activeDetail === "bookings";
                                                    const bookingItem = item as DetailBooking;
                                                    const userItem = item as DetailUser;
                                                    return (
                                                        <tr key={i} className="bg-white hover:bg-gray-50">
                                                            {isBooking ? (
                                                                <>
                                                                    <td className="px-6 py-4 font-medium text-gray-900">
                                                                        {bookingItem.profiles?.full_name || "Unknown"}
                                                                        <div className="text-[10px] text-gray-400 font-normal">{bookingItem.profiles?.email}</div>
                                                                    </td>
                                                                    <td className="px-6 py-4">
                                                                        {(() => {
                                                                            const d = new Date(bookingItem.start_time);
                                                                            return isNaN(d.getTime()) ? "Invalid Date" : format(d, "PPP p");
                                                                        })()}
                                                                    </td>
                                                                    <td className="px-6 py-4">
                                                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${bookingItem.clinic_type === "clinic" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                                                                            }`}>
                                                                            {bookingItem.clinic_type}
                                                                        </span>
                                                                    </td>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <td className="px-6 py-4 font-medium text-gray-900">{userItem.full_name}</td>
                                                                    <td className="px-6 py-4">{userItem.email}</td>
                                                                </>
                                                            )}
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Pagination Controls */}
                                    {totalPages > 1 && (
                                        <div className="flex items-center justify-between pt-4">
                                            <button
                                                disabled={currentPage === 1}
                                                onClick={() => setCurrentPage(p => p - 1)}
                                                className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md disabled:opacity-50 transition-colors"
                                            >
                                                Previous
                                            </button>
                                            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                                                Page {currentPage} of {totalPages}
                                            </span>
                                            <button
                                                disabled={currentPage === totalPages}
                                                onClick={() => setCurrentPage(p => p + 1)}
                                                className="px-4 py-2 text-sm bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-md disabled:opacity-50 transition-colors font-semibold"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}
            </motion.div>
        </div>
    );
};

export default AnalyticsPage;
