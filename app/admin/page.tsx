'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { getAdminProducts, getAdminStats, checkIsAdmin, adminDeleteProduct, updateProductStatus, getAdminUsers } from '@/lib/api';
import { Product } from '@/lib/types';
import {
    Trash2, Eye, Users, Building, TrendingUp, ChevronLeft, ChevronRight,
    Search, Filter, CheckCircle, XCircle, Download, LayoutDashboard,
    Home, Key, Settings, LogOut, Menu, X
} from 'lucide-react';

interface AdminUser {
    userId: string;
    name?: string;
    email?: string;
    contactNumber: string;
    totalProperties: number;
    activeProperties: number;
}

export default function AdminPage() {
    const { user, isLoading, logout } = useAuth();
    const router = useRouter();
    const [properties, setProperties] = useState<Product[]>([]);
    const [usersList, setUsersList] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [stats, setStats] = useState({ total: 0, users: 0, active: 0 });
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Pagination & Filter state
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'users'>('overview');

    const ITEMS_PER_PAGE = 10;

    const fetchProducts = useCallback(async (page: number) => {
        setLoading(true);
        try {
            const data = await getAdminProducts(page, ITEMS_PER_PAGE, searchQuery, statusFilter);
            setProperties(data.products);
            setTotalPages(Math.ceil(data.total / ITEMS_PER_PAGE));
            setCurrentPage(page);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    }, [searchQuery, statusFilter]);

    const fetchUsers = useCallback(async (page: number) => {
        setLoading(true);
        try {
            const data = await getAdminUsers(page, ITEMS_PER_PAGE);
            setUsersList(data.users);
            setTotalPages(Math.ceil(data.total / ITEMS_PER_PAGE));
            setCurrentPage(page);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/');
        } else if (user) {
            checkAdmin();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, isLoading, router]);

    // Debounce search
    useEffect(() => {
        if (!isAdmin || activeTab === 'overview') return;

        const timer = setTimeout(() => {
            if (activeTab === 'properties') {
                fetchProducts(1);
            } else if (activeTab === 'users') {
                fetchUsers(1);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [searchQuery, statusFilter, isAdmin, activeTab, fetchProducts, fetchUsers]);

    const fetchStats = async () => {
        try {
            const data = await getAdminStats();
            setStats(data);
        } catch (error) {
            console.error("Error fetching stats", error);
        }
    };

    const checkAdmin = useCallback(async () => {
        if (!user) return;

        const adminStatus = await checkIsAdmin(user.id);
        setIsAdmin(adminStatus);

        if (!adminStatus) {
            router.push('/');
        } else {
            fetchStats();
        }
    }, [user, router]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            if (activeTab === 'properties') fetchProducts(newPage);
            if (activeTab === 'users') fetchUsers(newPage);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to remove this listing?')) return;
        if (!user) return;

        try {
            await adminDeleteProduct(id, user.id);
            fetchProducts(currentPage);
            fetchStats();
        } catch (error) {
            console.error('Error deleting:', error);
            alert('Failed to delete property');
        }
    };

    const handleStatusToggle = async (id: string, currentStatus: boolean) => {
        if (!user) return;
        try {
            await updateProductStatus(id, !currentStatus, user.id);
            setProperties(properties.map(p =>
                p.id === id ? { ...p, availableForSale: !currentStatus } : p
            ));
            fetchStats();
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    const handleExport = () => {
        if (activeTab === 'properties') {
            const headers = ['ID', 'Title', 'Price', 'Status', 'Contact', 'User ID'];
            const csvContent = [
                headers.join(','),
                ...properties.map(p => [
                    p.id,
                    `"${p.title.replace(/"/g, '""')}"`,
                    p.priceRange.minVariantPrice.amount,
                    p.availableForSale ? 'Active' : 'Inactive',
                    p.contactNumber || '',
                    p.userId || ''
                ].join(','))
            ].join('\n');

            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `nbfhomes-listings-${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900"></div>
            </div>
        );
    }

    if (!user || !isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50">
                <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <LogOut className="w-8 h-8 text-red-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-neutral-900 mb-2">Access Restricted</h1>
                    <p className="text-neutral-500 mb-6">This area is for administrators only.</p>
                    <button onClick={() => router.push('/')} className="px-6 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors">
                        Return Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-100 flex pt-20">
            {/* Sidebar */}
            <aside className={`fixed left-0 top-20 bottom-0 z-40 w-64 bg-white border-r border-neutral-200 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}>
                <div className="h-full flex flex-col">
                    <div className="p-6 border-b border-neutral-100">
                        <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
                            <Building className="w-6 h-6" />
                            Admin Panel
                        </h2>
                        <p className="text-xs text-neutral-500 mt-1">Property Management</p>
                    </div>

                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-neutral-900 text-white shadow-lg shadow-neutral-900/20' : 'text-neutral-600 hover:bg-neutral-50'}`}
                        >
                            <LayoutDashboard className="w-5 h-5" />
                            Dashboard
                        </button>
                        <button
                            onClick={() => { setActiveTab('properties'); fetchProducts(1); }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'properties' ? 'bg-neutral-900 text-white shadow-lg shadow-neutral-900/20' : 'text-neutral-600 hover:bg-neutral-50'}`}
                        >
                            <Home className="w-5 h-5" />
                            All Listings
                        </button>
                        <button
                            onClick={() => { setActiveTab('users'); fetchUsers(1); }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'users' ? 'bg-neutral-900 text-white shadow-lg shadow-neutral-900/20' : 'text-neutral-600 hover:bg-neutral-50'}`}
                        >
                            <Users className="w-5 h-5" />
                            Landlords & Users
                        </button>
                    </nav>

                    <div className="p-4 border-t border-neutral-100">
                        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-neutral-50 mb-2">
                            <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-bold">
                                {user.email?.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-neutral-900 truncate">Admin</p>
                                <p className="text-xs text-neutral-500 truncate">{user.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0 overflow-hidden">
                {/* Mobile Header Toggle */}
                <div className="lg:hidden p-4 bg-white border-b border-neutral-200 flex items-center justify-between">
                    <h1 className="font-bold text-lg">NBFHOMES Admin</h1>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg hover:bg-neutral-100">
                        {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
                    {activeTab === 'overview' && (
                        <div className="space-y-6 animate-in fade-in duration-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-2xl font-bold text-neutral-900">Dashboard Overview</h1>
                                    <p className="text-neutral-500">Welcome back, here's what's happening today.</p>
                                </div>
                                <button onClick={fetchStats} className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors">
                                    <TrendingUp className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-neutral-500">Total Properties</p>
                                            <h3 className="text-3xl font-bold text-neutral-900 mt-2">{stats.total}</h3>
                                            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                                <TrendingUp className="w-3 h-3" /> +12% from last month
                                            </p>
                                        </div>
                                        <div className="p-3 bg-blue-50 rounded-xl">
                                            <Building className="w-6 h-6 text-blue-600" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-neutral-500">Active Listings</p>
                                            <h3 className="text-3xl font-bold text-neutral-900 mt-2">{stats.active}</h3>
                                            <p className="text-xs text-neutral-500 mt-1">Currently visible on site</p>
                                        </div>
                                        <div className="p-3 bg-green-50 rounded-xl">
                                            <Key className="w-6 h-6 text-green-600" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-neutral-500">Total Users</p>
                                            <h3 className="text-3xl font-bold text-neutral-900 mt-2">{stats.users}</h3>
                                            <p className="text-xs text-neutral-500 mt-1">Landlords & Tenants</p>
                                        </div>
                                        <div className="p-3 bg-orange-50 rounded-xl">
                                            <Users className="w-6 h-6 text-orange-600" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'properties' && (
                        <div className="space-y-6 animate-in fade-in duration-500">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-neutral-900">Property Listings</h1>
                                    <p className="text-neutral-500">Manage all rental properties</p>
                                </div>
                                <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm font-medium hover:bg-neutral-50 transition-colors">
                                    <Download className="w-4 h-4" /> Export CSV
                                </button>
                            </div>

                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-neutral-100 flex flex-col sm:flex-row gap-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Search by title, location or ID..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 bg-neutral-50 border-none rounded-xl focus:ring-2 focus:ring-neutral-900 transition-all"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Filter className="text-neutral-400 w-5 h-5" />
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="bg-neutral-50 border-none rounded-xl px-4 py-2 focus:ring-2 focus:ring-neutral-900 cursor-pointer"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[800px]">
                                        <thead className="bg-neutral-50/50 border-b border-neutral-100">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Property Details</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Rent/Price</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Owner Contact</th>
                                                <th className="px-6 py-4 text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-100">
                                            {properties.map((property) => (
                                                <tr key={property.id} className="hover:bg-neutral-50/50 transition-colors group">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-4">
                                                            <div className="h-16 w-16 flex-shrink-0 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200">
                                                                {property.featuredImage?.url ? (
                                                                    <img className="h-full w-full object-cover" src={property.featuredImage.url} alt="" />
                                                                ) : (
                                                                    <div className="h-full w-full flex items-center justify-center text-neutral-400">
                                                                        <Building className="w-6 h-6" />
                                                                    </div>
                                                                )}
                                                            </div>
                                                            <div>
                                                                <div className="font-semibold text-neutral-900 max-w-[200px] truncate" title={property.title}>{property.title}</div>
                                                                <div className="flex items-center gap-2 mt-1">
                                                                    <span className="text-xs px-2 py-0.5 bg-neutral-100 rounded text-neutral-600 border border-neutral-200">
                                                                        {property.tags?.[0] || 'Rental'}
                                                                    </span>
                                                                    <span className="text-xs text-neutral-400">ID: {property.id.slice(0, 6)}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <button
                                                            onClick={() => handleStatusToggle(property.id, property.availableForSale)}
                                                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all ${property.availableForSale
                                                                ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                                                                : 'bg-neutral-100 text-neutral-600 border-neutral-200 hover:bg-neutral-200'
                                                                }`}
                                                        >
                                                            <span className={`w-1.5 h-1.5 rounded-full ${property.availableForSale ? 'bg-green-500' : 'bg-neutral-500'}`}></span>
                                                            {property.availableForSale ? 'Available' : 'Inactive'}
                                                        </button>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="font-medium text-neutral-900">
                                                            ₹{Number(property.priceRange.minVariantPrice.amount).toLocaleString('en-IN')}
                                                            <span className="text-xs text-neutral-500 font-normal">/mo</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm text-neutral-900">{property.contactNumber || 'N/A'}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button onClick={() => router.push(`/product/${property.handle}`)} className="p-2 text-neutral-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="View">
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                            <button onClick={() => handleDelete(property.id)} className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete">
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {/* Pagination */}
                                <div className="px-6 py-4 border-t border-neutral-100 flex items-center justify-between bg-neutral-50/30">
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="flex items-center px-4 py-2 text-sm font-medium rounded-lg text-neutral-600 bg-white border border-neutral-200 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                                    </button>
                                    <span className="text-sm text-neutral-600">Page {currentPage} of {totalPages}</span>
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="flex items-center px-4 py-2 text-sm font-medium rounded-lg text-neutral-600 bg-white border border-neutral-200 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Next <ChevronRight className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className="space-y-6 animate-in fade-in duration-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-2xl font-bold text-neutral-900">User Management</h1>
                                    <p className="text-neutral-500">Landlords and Tenants</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[800px]">
                                        <thead className="bg-neutral-50/50 border-b border-neutral-100">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">User Profile</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Contact Info</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Properties Listed</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral-100">
                                            {usersList.map((userItem) => (
                                                <tr key={userItem.userId} className="hover:bg-neutral-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-10 w-10 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold shadow-sm">
                                                                {userItem.name ? userItem.name.charAt(0).toUpperCase() : 'U'}
                                                            </div>
                                                            <div>
                                                                <div className="font-medium text-neutral-900">{userItem.name || 'Unknown User'}</div>
                                                                <div className="text-xs text-neutral-400 font-mono">ID: {userItem.userId.slice(0, 8)}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex flex-col gap-1">
                                                            <span className="text-sm text-neutral-900">{userItem.email}</span>
                                                            <span className="text-xs text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded w-fit">{userItem.contactNumber || 'No Phone'}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <Building className="w-4 h-4 text-neutral-400" />
                                                            <span className="font-medium text-neutral-900">{userItem.totalProperties}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${userItem.activeProperties > 0 ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-neutral-100 text-neutral-600 border border-neutral-200'}`}>
                                                            {userItem.activeProperties} Active Listings
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {/* Pagination (Reused) */}
                                <div className="px-6 py-4 border-t border-neutral-100 flex items-center justify-between bg-neutral-50/30">
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="flex items-center px-4 py-2 text-sm font-medium rounded-lg text-neutral-600 bg-white border border-neutral-200 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                                    </button>
                                    <span className="text-sm text-neutral-600">Page {currentPage} of {totalPages}</span>
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="flex items-center px-4 py-2 text-sm font-medium rounded-lg text-neutral-600 bg-white border border-neutral-200 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        Next <ChevronRight className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
