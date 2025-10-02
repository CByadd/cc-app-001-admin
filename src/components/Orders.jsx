import React, { useState, useEffect } from 'react';
import { fetchOrders, updateOrderStatus, getOrderStats, deleteOrder } from '../api';
import AlertModal from './AlertModal';
import { 
  FaEye, 
  FaEdit, 
  FaTrash,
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
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [alertModal, setAlertModal] = useState({ isOpen: false, type: 'info', title: '', message: '' });

  useEffect(() => {
    loadOrders();
    loadStats();
  }, []);

  const loadOrders = async () => {
    try {
      const { data } = await fetchOrders();
      setOrders(data);
      // console.log("Fetched orders:", JSON.stringify(data, null, 2));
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
      setAlertModal({ 
        isOpen: true, 
        type: 'success', 
        title: 'Success', 
        message: 'Order status updated successfully!' 
      });
    } catch (error) {
      console.error('Error updating order:', error);
      setAlertModal({ 
        isOpen: true, 
        type: 'error', 
        title: 'Error', 
        message: 'Failed to update order status. Please try again.' 
      });
    }
  };

  const handleDeleteOrder = async (orderId) => {
    setAlertModal({ 
      isOpen: true, 
      type: 'warning', 
      title: 'Confirm Delete', 
      message: 'Are you sure you want to delete this order? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      showCancel: true,
      onConfirm: async () => {
        try {
          await deleteOrder(orderId);
          await loadOrders();
          await loadStats();
          setAlertModal({ 
            isOpen: true, 
            type: 'success', 
            title: 'Success', 
            message: 'Order deleted successfully!' 
          });
        } catch (error) {
          console.error('Error deleting order:', error);
          setAlertModal({ 
            isOpen: true, 
            type: 'error', 
            title: 'Error', 
            message: 'Failed to delete order. Please try again.' 
          });
        }
      }
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
      'Confirmed': 'bg-blue-50 text-blue-700 border-blue-200',
      'Processing': 'bg-purple-50 text-purple-700 border-purple-200',
      'Shipped': 'bg-indigo-50 text-indigo-700 border-indigo-200',
      'Delivered': 'bg-green-50 text-green-700 border-green-200',
      'Cancelled': 'bg-red-50 text-red-700 border-red-200'
    };
    return colors[status] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
      'Paid': 'bg-green-50 text-green-700 border-green-200',
      'Failed': 'bg-red-50 text-red-700 border-red-200'
    };
    return colors[status] || 'bg-gray-50 text-gray-700 border-gray-200';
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
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

const handleExport = () => {
  if (!orders || orders.length === 0) {
    setAlertModal({ 
      isOpen: true, 
      type: 'warning', 
      title: 'No Data', 
      message: 'No orders to export!' 
    });
    return;
  }

  // Prepare data for Excel
  const exportData = orders.map(order => ({
    "Order Number": order.orderNumber,
    "Customer Name": order.customer?.name,
    "Customer Email": order.customer?.email,
    "Customer Phone": order.customer?.phone,
    "Customer Address": order.customer?.address 
      ? `${order.customer.address.street || ""}, ${order.customer.address.city || ""}, ${order.customer.address.state || ""}, ${order.customer.address.zip || ""}`
      : "",
    "Order Status": order.orderStatus,
    "Payment Status": order.paymentDetails?.paymentStatus,
    "Payment Method": order.paymentMethod,
    "UPI Ref ID": order.paymentDetails?.upiReferenceId,
    "Shipping Method": order.shippingMethod,
    "Order Subtotal": order.orderTotal?.subtotal,
    "Shipping Cost": order.orderTotal?.shipping,
    "Tax": order.orderTotal?.tax,
    "Order Total": order.orderTotal?.total,
    "Items": order.items?.map(it => `${it.title} (x${it.quantity})`).join(", "),
    "Notes": order.notes,
    "Estimated Delivery": order.estimatedDelivery ? formatDate(order.estimatedDelivery) : "",
    "Created At": order.createdAt ? formatDate(order.createdAt) : "",
    "Last Updated": order.updatedAt ? formatDate(order.updatedAt) : ""
  }));

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(exportData);

  // Auto-fit columns
  const colWidths = Object.keys(exportData[0]).map(
    key => ({ wch: Math.max(key.length, ...exportData.map(row => (row[key] ? row[key].toString().length : 0))) + 2 })
  );
  worksheet["!cols"] = colWidths;

  // Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");

  // Generate Excel file
  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const data = new Blob([excelBuffer], { type: "application/octet-stream" });

  // Save file
  saveAs(data, `Orders_${new Date().toISOString().slice(0,10)}.xlsx`);
};


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
            {/* <p className="text-gray-600 mt-1">Manage customer orders and track their status</p> */}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleExport}   className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 text-sm">
              <FaDownload />
              Export
            </button>
            {/* <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 text-sm">
              <FaPlus />
              New Order
            </button> */}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Orders</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalOrders || 0}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FaShoppingBag className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pending</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pendingOrders || 0}</p>
            </div>
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <FaClock className="text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Delivered</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.deliveredOrders || 0}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <FaBox className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Revenue</p>
              <p className="text-2xl font-semibold text-gray-900">₹{stats.totalRevenue?.toFixed(0) || '0'}</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FaRupeeSign className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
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
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Recent Orders ({filteredOrders.length})</h2>
        </div>
        
        <div className="divide-y divide-gray-100">
          {filteredOrders.map((order) => (
            <div key={order._id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Order Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{order.orderNumber}</h3>
                      <p className="text-sm text-gray-600">{order.customer.name}</p>
                      <p className="text-sm text-gray-500">{order.customer.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₹{order.orderTotal.total.toFixed(2)}</p>
                      <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className={`px-3 py-1 rounded-full border ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                    <span className={`px-3 py-1 rounded-full border ${getPaymentStatusColor(order.paymentDetails?.paymentStatus || 'Pending')}`}>
                      {order.paymentDetails?.paymentStatus || 'Pending'}
                    </span>
                    <span className="text-gray-600">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedOrder(order);
                      setShowModal(true);
                      // console.log("Viewing order details:", JSON.stringify(order, null, 2));
                    }}
                    className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                  >
                    <FaEye className="inline mr-1" />
                    View
                  </button>
                  <button
                    onClick={() => {
                      setSelectedOrder(order);
                      setShowModal(true);
                    }}
                    className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm"
                  >
                    <FaEdit className="inline mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteOrder(order._id)}
                    className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm"
                  >
                    <FaTrash className="inline mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-6 w-11/12 md:w-3/4 lg:w-2/3 shadow-xl rounded-lg bg-white max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Order Details</h3>
                <p className="text-blue-600 font-medium">{selectedOrder.orderNumber}</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FaTimesCircle className="text-2xl" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Customer Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FaUser className="text-blue-600" />
                  Customer Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Name</p>
                    <p className="font-medium">{selectedOrder.customer.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Email</p>
                    <p className="font-medium">{selectedOrder.customer.email}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Phone</p>
                    <p className="font-medium">{selectedOrder.customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Address</p>
                    <p className="font-medium">
                      {selectedOrder.customer.address.street}, {selectedOrder.customer.address.city}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {selectedOrder.customer.address.state} - {selectedOrder.customer.address.zipCode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-orange-600" />
                  Shipping Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Shipping Method</p>
                    <p className="font-medium">{selectedOrder.shippingMethod || 'Standard Delivery'}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Order Date</p>
                    <p className="font-medium">{formatDate(selectedOrder.createdAt)}</p>
                  </div>
                  {selectedOrder.notes && (
                    <div className="md:col-span-2">
                      <p className="text-gray-600">Order Notes</p>
                      <p className="font-medium bg-white p-2 rounded border">{selectedOrder.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Details */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FaCreditCard className="text-purple-600" />
                  Payment Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Payment Method</p>
                    <p className="font-medium">UPI</p>
                  </div>
                  <div>
                    <p className="text-gray-600">UPI Reference ID</p>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-blue-600 font-mono">
                        {selectedOrder.paymentDetails?.upiReferenceId || 'Not provided'}
                      </p>
                      {selectedOrder.paymentDetails?.upiReferenceId && (
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(selectedOrder.paymentDetails.upiReferenceId);
                            setAlertModal({ 
                              isOpen: true, 
                              type: 'success', 
                              title: 'Copied', 
                              message: 'UPI Reference ID copied to clipboard!' 
                            });
                          }}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                          title="Copy to clipboard"
                        >
                          📋
                        </button>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-600">Payment Status</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(selectedOrder.paymentDetails?.paymentStatus || 'Pending')}`}>
                      {selectedOrder.paymentDetails?.paymentStatus || 'Pending'}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-600">Transaction Screenshot</p>
                    {selectedOrder.paymentDetails?.transactionScreenshot ? (
                      <div className="mt-2">
                        <img 
                          src={selectedOrder.paymentDetails.transactionScreenshot} 
                          alt="Payment Screenshot"
                          className="w-32 h-32 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => window.open(selectedOrder.paymentDetails.transactionScreenshot, '_blank')}
                        />
                        <p className="text-xs text-gray-500 mt-1">Click to view full size</p>
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No screenshot uploaded</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FaShoppingBag className="text-green-600" />
                  Order Items
                </h4>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="bg-white p-3 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                          {item.size && (
                            <p className="text-sm text-gray-600">Size: {item.size}</p>
                          )}
                          {item.shipment > 0 && (
                            <p className="text-sm text-gray-600">Shipment: ₹{item.shipment}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">₹{(item.price * item.quantity).toFixed(2)}</p>
                          {item.shipment > 0 && (
                            <p className="text-xs text-gray-500">+ ₹{item.shipment} shipping</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{selectedOrder.orderTotal.subtotal?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="font-medium">₹{selectedOrder.orderTotal.shipping?.toFixed(2) || '0.00'}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                    <span className="font-semibold text-gray-900">Total:</span>
                    <span className="text-xl font-bold text-green-600">₹{selectedOrder.orderTotal.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Status Update */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <FaTruck className="text-purple-600" />
                  Update Status
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Order Status</label>
                    <select
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Status</label>
                    <select
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleStatusUpdate(
                    selectedOrder._id,
                    selectedOrder.orderStatus,
                    selectedOrder.paymentDetails?.paymentStatus
                  )}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Alert Modal */}
      <AlertModal
        isOpen={alertModal.isOpen}
        onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
        type={alertModal.type}
        title={alertModal.title}
        message={alertModal.message}
        confirmText={alertModal.confirmText}
        cancelText={alertModal.cancelText}
        showCancel={alertModal.showCancel}
        onConfirm={alertModal.onConfirm}
      />
    </div>
  );
};

export default Orders;
