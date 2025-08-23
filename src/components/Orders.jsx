import React, { useState, useEffect } from 'react';
import { fetchOrders, updateOrderStatus, getOrderStats } from '../api';
import { 
  FaEye, 
  FaEdit, 
  FaTruck, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaShoppingBag, 
  FaClock, 
  FaBox, 
  FaRupeeSign, 
  FaUser, 
  FaMapMarkerAlt, 
  FaCreditCard,
  FaFilter,
  FaDownload,
  FaPlus,
  FaSearch
} from 'react-icons/fa';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadOrders();
    loadStats();
  }, []);

  const loadOrders = async () => {
    try {
      const { data } = await fetchOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const { data } = await getOrderStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus, paymentStatus) => {
    try {
      await updateOrderStatus(orderId, { orderStatus: newStatus, paymentStatus });
      await loadOrders();
      await loadStats();
      setShowModal(false);
      setSelectedOrder(null);
    } catch (error) {
      console.error('Error updating order:', error);
      alert('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-amber-100 text-amber-800 border-amber-200',
      'Confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
      'Processing': 'bg-purple-100 text-purple-800 border-purple-200',
      'Shipped': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Delivered': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'Cancelled': 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-amber-100 text-amber-800 border-amber-200',
      'Paid': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'Failed': 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.orderStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">Order Management</h1>
            <p className="text-xl text-purple-100">Track and manage all customer orders efficiently</p>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
              <FaShoppingBag className="text-6xl text-white/80" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Orders</p>
              <p className="text-4xl font-bold text-gray-800">{stats.totalOrders || 0}</p>
              <p className="text-green-600 text-sm font-medium">+12% from last month</p>
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
              <FaShoppingBag className="text-blue-600 text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pending</p>
              <p className="text-4xl font-bold text-gray-800">{stats.pendingOrders || 0}</p>
              <p className="text-amber-600 text-sm font-medium">Requires attention</p>
            </div>
            <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center">
              <FaClock className="text-amber-600 text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Delivered</p>
              <p className="text-4xl font-bold text-gray-800">{stats.deliveredOrders || 0}</p>
              <p className="text-emerald-600 text-sm font-medium">Successfully completed</p>
            </div>
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <FaBox className="text-emerald-600 text-2xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Revenue</p>
              <p className="text-4xl font-bold text-gray-800">₹{stats.totalRevenue?.toFixed(0) || '0'}</p>
              <p className="text-purple-600 text-sm font-medium">Total earnings</p>
            </div>
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center">
              <FaRupeeSign className="text-purple-600 text-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-80"
              />
            </div>
            
            <div className="relative">
              <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-12 pr-8 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 shadow-lg flex items-center gap-2">
              <FaDownload />
              Export
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-200 shadow-lg flex items-center gap-2">
              <FaPlus />
              New Order
            </button>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <FaShoppingBag className="text-purple-600" />
            Recent Orders ({filteredOrders.length})
          </h2>
          <p className="text-gray-600 mt-1">Manage and track all customer orders</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Order Details
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-2xl border border-blue-200">
                      <div className="text-sm font-bold text-gray-900">{order.orderNumber}</div>
                      <div className="text-xs text-gray-600 mt-1">{order.paymentMethod}</div>
                      {order.paymentDetails?.upiReferenceId && (
                        <div className="text-xs text-blue-600 font-medium mt-1 bg-blue-100 px-2 py-1 rounded-lg">
                          UPI: {order.paymentDetails.upiReferenceId}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-2xl border border-green-200">
                      <div className="text-sm font-bold text-gray-900">{order.customer.name}</div>
                      <div className="text-xs text-gray-600 mt-1">{order.customer.email}</div>
                      <div className="text-xs text-gray-600">{order.customer.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-2xl border border-purple-200">
                      <div className="text-sm font-bold text-gray-900">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </div>
                      <div className="text-xs text-gray-600 mt-1 line-clamp-2 max-w-xs">
                        {order.items.map(item => item.title).join(', ')}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 p-4 rounded-2xl border border-emerald-200">
                      <div className="text-lg font-bold text-emerald-800">₹{order.orderTotal.total.toFixed(2)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-4 py-2 text-xs font-semibold rounded-full border ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-4 py-2 text-xs font-semibold rounded-full border ${getPaymentStatusColor(order.paymentDetails?.paymentStatus || 'Pending')}`}>
                      {order.paymentDetails?.paymentStatus || 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <div className="bg-gray-50 px-4 py-2 rounded-2xl">
                      {formatDate(order.createdAt)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowModal(true);
                        }}
                        className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-3 rounded-2xl transition-colors duration-200 hover:scale-105"
                        title="View Details"
                      >
                        <FaEye className="text-sm" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowModal(true);
                        }}
                        className="bg-green-100 hover:bg-green-200 text-green-700 p-3 rounded-2xl transition-colors duration-200 hover:scale-105"
                        title="Edit Order"
                      >
                        <FaEdit className="text-sm" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-6 w-11/12 md:w-4/5 lg:w-3/5 shadow-2xl rounded-3xl bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">
                    Order Details
                  </h3>
                  <p className="text-xl text-purple-600 font-semibold">{selectedOrder.orderNumber}</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-2 hover:bg-gray-100 rounded-2xl"
                >
                  <FaTimesCircle className="text-3xl" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Customer Info Card */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-3xl border border-blue-200">
                  <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-3 text-xl">
                    <FaUser className="text-blue-600" />
                    Customer Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Name</p>
                      <p className="font-semibold text-gray-800 text-lg">{selectedOrder.customer.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Email</p>
                      <p className="font-semibold text-gray-800 text-lg">{selectedOrder.customer.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Phone</p>
                      <p className="font-semibold text-gray-800 text-lg">{selectedOrder.customer.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium">Address</p>
                      <p className="font-semibold text-gray-800 text-lg">
                        {selectedOrder.customer.address.street}, {selectedOrder.customer.address.city}, {selectedOrder.customer.address.state} {selectedOrder.customer.address.zipCode}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items Card */}
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-8 rounded-3xl border border-purple-200">
                  <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-3 text-xl">
                    <FaShoppingBag className="text-purple-600" />
                    Order Items
                  </h4>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="bg-white p-6 rounded-2xl border border-purple-200 flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-gray-800 text-lg">{item.title}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity} {item.size && `| Size: ${item.size}`}</p>
                        </div>
                        <p className="font-bold text-purple-600 text-xl">₹{item.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Total Card */}
                <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 p-8 rounded-3xl border border-emerald-200">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gray-800">Total Amount:</span>
                    <span className="text-4xl font-bold text-emerald-600">₹{selectedOrder.orderTotal.total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Status Update Card */}
                <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-8 rounded-3xl border border-amber-200">
                  <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-3 text-xl">
                    <FaTruck className="text-amber-600" />
                    Update Status
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Order Status</label>
                      <select
                        className="w-full border border-gray-300 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg"
                        defaultValue={selectedOrder.orderStatus}
                        onChange={(e) => {
                          const newOrder = { ...selectedOrder, orderStatus: e.target.value };
                          setSelectedOrder(newOrder);
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Payment Status</label>
                      <select
                        className="w-full border border-gray-300 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg"
                        defaultValue={selectedOrder.paymentDetails?.paymentStatus || 'Pending'}
                        onChange={(e) => {
                          const newOrder = { 
                            ...selectedOrder, 
                            paymentDetails: {
                              ...selectedOrder.paymentDetails,
                              paymentStatus: e.target.value
                            }
                          };
                          setSelectedOrder(newOrder);
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                        <option value="Failed">Failed</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Payment Information Card */}
                {selectedOrder.paymentDetails && (
                  <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-8 rounded-3xl border border-indigo-200">
                    <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-3 text-xl">
                      <FaCreditCard className="text-indigo-600" />
                      Payment Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-600 font-medium">UPI Reference ID</p>
                        <p className="font-semibold text-gray-800 text-lg">{selectedOrder.paymentDetails.upiReferenceId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 font-medium">Payment Status</p>
                        <p className="font-semibold text-gray-800 text-lg">{selectedOrder.paymentDetails.paymentStatus}</p>
                      </div>
                      {selectedOrder.paymentDetails.transactionScreenshot && (
                        <div className="md:col-span-2">
                          <p className="text-sm text-gray-600 font-medium">Transaction Screenshot</p>
                          <p className="font-semibold text-gray-800 text-lg">{selectedOrder.paymentDetails.transactionScreenshot}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end space-x-4 pt-8">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-8 py-4 border border-gray-300 rounded-2xl text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-semibold text-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(
                      selectedOrder._id,
                      selectedOrder.orderStatus,
                      selectedOrder.paymentDetails?.paymentStatus
                    )}
                    className="px-10 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 font-semibold text-lg shadow-2xl"
                  >
                    Update Status
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
