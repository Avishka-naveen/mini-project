import React, { useContext, useEffect, useState } from 'react';
import {
  FaBookmark,
  FaCheck,
  FaTimes,
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaInfoCircle,
  FaCheckCircle,
  FaTrash
} from 'react-icons/fa';
import { AppContext } from '../../Context/Appcontext';
import axios from 'axios';
import { IoMdDoneAll } from 'react-icons/io';
import { toast } from 'react-toastify';

function WorkerMyBookings() {
  const [reservation, setReservation] = useState([]);
  const { backendUrl } = useContext(AppContext);

  const [detailsVisible, setDetailsVisible] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedReservation, setSelectedReservation] = useState(null);

  const [visibleAcceptModel, setVisibleAcceptModel] = useState(false);
  const [visibleDeleteModel, setVisibleDeleteModel] = useState(false);
  const [visibleCompleteModel, setVisibleCompleteModel] = useState(false);

  const [loading, setLoading] = useState(true);



  const fetchBookingData = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        backendUrl + '/api/worker/getMyReservations',
        { withCredentials: true }
      );

      if (response.data.success) {
        setReservation(response.data.reservation || []);
      } else {
        toast.error(response.data.message || 'Failed to load bookings');
      }
    } catch (error) {
      console.error('Error fetching booking data:', error);
      toast.error(error.response?.data?.message || 'Error fetching bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingData();
  }, []);

  const toMidnight = (date) => {
    const dt = new Date(date);
    dt.setHours(0, 0, 0, 0);
    return dt;
  };

  const today = toMidnight(new Date());

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const endOfWeek = new Date(today);
  endOfWeek.setDate(endOfWeek.getDate() + 7);

  const getDateCategory = (dateStr) => {
    const date = toMidnight(dateStr);

    if (date < today) return 'past';
    if (date.getTime() === today.getTime()) return 'today';
    if (date.getTime() === tomorrow.getTime()) return 'tomorrow';
    if (date < endOfWeek) return 'thisWeek';

    return 'later';
  };

  const CATEGORY_ORDER = [
    {
      key: 'today',
      label: 'Today',
      color: 'text-orange-600 dark:text-orange-400',
      border: 'border-orange-300 dark:border-orange-700/50'
    },
    {
      key: 'tomorrow',
      label: 'Tomorrow',
      color: 'text-yellow-600 dark:text-yellow-400',
      border: 'border-yellow-300 dark:border-yellow-700/50'
    },
    {
      key: 'thisWeek',
      label: 'This Week',
      color: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-300 dark:border-blue-700/50'
    },
    {
      key: 'later',
      label: 'Later',
      color: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-300 dark:border-purple-700/50'
    },
    {
      key: 'past',
      label: 'Past',
      emoji: <FaCheckCircle />,
      color: 'text-gray-600 dark:text-gray-400',
      border: 'border-gray-300 dark:border-gray-700'
    }
  ];

  const groupedReservations = CATEGORY_ORDER.reduce((acc, cat) => {
    acc[cat.key] = [];
    return acc;
  }, {});

  reservation.forEach((r) => {
    const category = getDateCategory(r.date);
    if (groupedReservations[category]) {
      groupedReservations[category].push(r);
    }
  });

  Object.keys(groupedReservations).forEach((key) => {
    groupedReservations[key].sort((a, b) =>
      key === 'past'
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );
  });

  const getStatusColor = (status) => {
    const colors = {
      pending:
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      confirmed:
        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      rejected:
        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      completed:
        'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
    };

    return (
      colors[status] ||
      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    );
  };

  const handleViewCustomer = (customer,booking) => {
    setSelectedCustomer(customer);
    setSelectedReservation(booking);
    setDetailsVisible(true);
  };

  const handleCloseModal = () => {
    setDetailsVisible(false);
    setSelectedCustomer(null);
    setSelectedReservation(null);
  };

  const handleAccept = async () => {
    if (!selectedReservation) return;

    try {
      const response = await axios.post(
        backendUrl + '/api/worker/acceptUserBooking',
        { reservationId: selectedReservation._id },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setSelectedReservation(null);
        setVisibleAcceptModel(false);
        await fetchBookingData();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to accept booking');
    }
  };

  const handleReject = async () => {
    if (!selectedReservation) return;

    try {
      const response = await axios.post(
        backendUrl + '/api/worker/rejectUserBooking',
        { reservationId: selectedReservation._id },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setSelectedReservation(null);
        setVisibleDeleteModel(false);
        await fetchBookingData();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject booking');
    }
  };

  const handleComplete = async () => {
    if (!selectedReservation) return;

    try {
      const response = await axios.post(
        backendUrl + '/api/worker/completeUserBooking',
        { reservationId: selectedReservation._id },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setSelectedReservation(null);
        setVisibleCompleteModel(false);
        await fetchBookingData();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to complete booking');
    }
  };
  const handleDelete=async(id)=>{
    try {
      const response=await axios.post(backendUrl+"/api/worker/deleteUserBooking",{ reservationId:id })
      if(response.data.success){
        toast.success(response.data.message);
        await fetchBookingData();

      }
      
    } catch (error) {
      toast.error(error.response?.data?.message);
      
    }
  }
  const renderBookingRow = (booking, index) => (
    <tr
      key={booking._id || index}
      className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
    >
      <td className="px-2.5 sm:px-4 py-3 hidden sm:table-cell text-gray-800 dark:text-gray-200 font-medium">
        {index + 1}
      </td>

      <td className="px-2.5 sm:px-4 py-3 text-gray-700 text-xs dark:text-gray-300 whitespace-nowrap">
        {new Date(booking.date).toLocaleDateString('en-GB')}
      </td>

      <td className="px-2.5 sm:px-4 py-3 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => handleViewCustomer(booking.customerId,booking)}
            className="w-8 h-8 shrink-0 rounded-full cursor-pointer bg-blue-100 dark:bg-purple-900 flex items-center justify-center text-blue-600 dark:text-white text-xs font-bold"
          >
            {booking.customerId?.customerName
              ?.split(' ')
              ?.map((name) => name[0])
              .join('')
              .toUpperCase() || 'C'}
          </button>

          <span className="text-gray-700 hidden sm:block dark:text-gray-300 text-sm truncate">
            {booking.customerId?.customerName || 'Unknown'}
          </span>
        </div>
      </td>

      <td className="px-2.5 sm:px-4 py-3 hidden sm:table-cell text-gray-700 dark:text-gray-300">
        {booking.serviceId?.serviceName || 'General Service'}
      </td>

      <td className="px-2.5 sm:px-4 py-3 hidden sm:table-cell">
        <span
          className={`px-3 py-1 inline-block rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(booking.status)}`}
        >
          {booking.status || 'Pending'}
        </span>
      </td>

      <td className="px-2.5 sm:px-4 py-3">
        <div className="flex items-center justify-center gap-1.5 sm:gap-2">
          {booking.status === 'confirmed' && (
            <button
              type="button"
              onClick={() => {
                setSelectedReservation(booking);
                setVisibleCompleteModel(true);
              }}
              className="p-2 cursor-pointer text-white bg-blue-400 dark:bg-purple-400 hover:bg-blue-600 dark:hover:bg-purple-600 rounded-lg transition-colors"
            >
              <IoMdDoneAll />
            </button>
          )}

          {booking.status === 'pending' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setSelectedReservation(booking);
                  setVisibleAcceptModel(true);
                }}
                className="p-2 text-green-500 cursor-pointer dark:text-white bg-green-100 dark:bg-green-400 hover:text-green-700 dark:hover:text-white hover:bg-green-200 dark:hover:bg-green-600 rounded-lg transition-colors"
              >
                <FaCheck />
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedReservation(booking);
                  setVisibleDeleteModel(true);
                }}
                className="p-2 text-red-500 cursor-pointer dark:text-white bg-red-100 dark:bg-red-400 hover:text-red-700 dark:hover:text-white hover:bg-red-200 dark:hover:bg-red-600 rounded-lg transition-colors"
              >
                <FaTimes />
              </button>

            </>
          )}
          {
            (booking.status === "completed" || booking.status==="rejected" ) && (
              <button
                onClick={() =>  handleDelete(booking._id)}
               
                aria-label="Delete booking"
                className="inline-flex items-center justify-center
             w-7 h-7 rounded-md
             bg-red-50 text-red-600
             hover:bg-red-600 hover:text-white
             dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white
             border border-red-200 dark:border-red-800/40
             transition-all duration-200
             hover:shadow-md hover:shadow-red-500/30
           "
              >
                <FaTrash className="text-xs" />
              </button>
            )
          }
        </div>
      </td>
    </tr>
  );

  return (
    <div className="p-2 sm:p-6 dark:text-white w-full max-w-full min-w-0 overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <FaBookmark className="text-2xl sm:text-3xl shrink-0" />

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white truncate">
              My Bookings
            </h1>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage all your customer bookings
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Total:{' '}
            <span className="font-semibold text-gray-800 dark:text-white">
              {reservation.length}
            </span>
          </span>
        </div>
      </div>

      {/* loading effect */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
          <div className="flex items-end space-x-1.5 mb-6 h-16">
            <div className="w-2.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full animate-[wave_1.2s_ease-in-out_infinite] h-8 [animation-delay:-0.9s]" />
            <div className="w-2.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full animate-[wave_1.2s_ease-in-out_infinite] h-12 [animation-delay:-0.75s]" />
            <div className="w-2.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full animate-[wave_1.2s_ease-in-out_infinite] h-16 [animation-delay:-0.6s]" />
            <div className="w-2.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full animate-[wave_1.2s_ease-in-out_infinite] h-10 [animation-delay:-0.45s]" />
            <div className="w-2.5 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full animate-[wave_1.2s_ease-in-out_infinite] h-14 [animation-delay:-0.3s]" />
          </div>

          <p className="text-sm font-medium tracking-wide">
            Loading Reservations...
          </p>
          <p className="text-xs mt-1 opacity-70">Fetching your latest data</p>

          <style>{`
            @keyframes wave {
              0%, 100% {
                transform: scaleY(0.4);
                opacity: 0.6;
              }
              50% {
                transform: scaleY(1);
                opacity: 1;
              }
            }
          `}</style>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {CATEGORY_ORDER.filter((cat) => cat.key !== 'past').map((cat) => (
              <div
                key={cat.key}
                className={`bg-white dark:bg-gray-800 rounded-xl border ${cat.border} p-3 shadow-sm min-w-0`}
              >
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1">
                  {cat.emoji}
                  <span>{cat.label}</span>
                </p>

                <p className={`text-2xl font-bold ${cat.color}`}>
                  {groupedReservations[cat.key]?.length || 0}
                </p>
              </div>
            ))}
          </div>

          {reservation.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-10 text-center">
              <span className="text-4xl">📭</span>

              <p className="font-medium mt-2">No bookings found</p>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                You don't have any bookings yet.
              </p>
            </div>
          ) : (
            <div className="space-y-6 min-w-0">
              {CATEGORY_ORDER.map((cat) => {
                const items = groupedReservations[cat.key];
                if (!items || items.length === 0) return null;

                return (
                  <div
                    key={cat.key}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 min-w-0"
                  >
                    <div
                      className={`px-4 py-3 flex items-center justify-between border-l-4 ${cat.border} border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/40`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {cat.emoji && (
                          <span className="text-lg text-green-600 shrink-0">
                            {cat.emoji}
                          </span>
                        )}

                        <h2 className={`font-semibold ${cat.color} truncate`}>
                          {cat.label}
                        </h2>

                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 shrink-0">
                          {items.length}
                        </span>
                      </div>
                    </div>

                    <div className="overflow-x-auto min-w-0">
                      <table className="w-full text-sm min-w-[300px]">
                        <thead>
                          <tr className="bg-gray-50 dark:bg-gray-700/30 border-b border-gray-200 dark:border-gray-600">
                            <th className="px-2.5 sm:px-4 py-2 hidden sm:table-cell text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                              No.
                            </th>

                            <th className="px-2.5 sm:px-4 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                              Date
                            </th>

                            <th className="px-2.5 sm:px-4 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                              Customer
                            </th>

                            <th className="px-2.5 sm:px-4 py-2 hidden sm:table-cell text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                              Service
                            </th>

                            <th className="px-2.5 sm:px-4 py-2 hidden sm:table-cell text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                              Status
                            </th>

                            <th className="px-2.5 sm:px-4 py-2 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                              Action
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {items.map((booking, index) =>
                            renderBookingRow(booking, index)
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {detailsVisible && selectedCustomer && (

            
            <div
              className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 overflow-y-auto"
              onClick={handleCloseModal}
            >
              <div
                className="w-full max-w-md max-h-[90vh] overflow-y-auto animate-scale-in"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
                  <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 dark:from-purple-700 dark:to-blue-800 px-6 pt-8 pb-12">
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                      <div className="w-24 h-24 rounded-full dark:bg-gray-700 flex items-center justify-center font-bold text-3xl border-4 border-white dark:border-gray-800 text-blue-800 bg-blue-100 dark:text-white">
                        {selectedCustomer?.customerName
                          ?.split(' ')
                          ?.map((name) => name[0])
                          .join('')
                          .toUpperCase() || 'C'}
                      </div>
                    </div>
                  </div>

                  <div className="pt-14 px-6 pb-4 space-y-4">
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                        {selectedCustomer?.customerName || 'Customer'}
                      </h3>

                      <span className="inline-block mt-1 bg-blue-100 dark:bg-purple-900/50 text-blue-700 dark:text-purple-300 text-xs font-semibold px-3 py-1 rounded-full border border-blue-200 dark:border-purple-700/30">
                        {selectedCustomer?.role || 'Customer'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 min-w-0">
                        <FaUserCircle className="text-blue-500 dark:text-blue-400 text-lg shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            Full Name
                          </p>
                          <p className="text-sm text-gray-800 dark:text-white font-medium truncate">
                            {selectedCustomer?.customerName || 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 min-w-0">
                        <FaEnvelope className="text-blue-500 dark:text-blue-400 text-lg shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            Email
                          </p>
                          <p className="text-sm text-gray-800 dark:text-white break-all">
                            {selectedCustomer?.customerEmail || 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 min-w-0">
                        <FaPhone className="text-green-500 dark:text-green-400 text-lg shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            Phone
                          </p>
                          <p className="text-sm text-gray-800 dark:text-white">
                            {selectedCustomer?.customerPhone || 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 min-w-0">
                        <FaMapMarkerAlt className="text-red-500 dark:text-red-400 text-lg shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            Address
                          </p>
                          <p className="text-sm text-gray-800 dark:text-white truncate">
                            {selectedReservation?.customerAddress || 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 min-w-0">
                        <FaInfoCircle className="text-purple-500 dark:text-purple-400 text-lg shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                            Description
                          </p>
                          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                            {selectedReservation?.description ||
                              'No description available'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                      <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                        Customer since:{' '}
                        {selectedCustomer?.createdAt
                          ? new Date(selectedCustomer.createdAt).toLocaleDateString(
                            'en-US',
                            {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            }
                          )
                          : 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="w-full py-2.5 cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {visibleAcceptModel && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-sm">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  Accept Booking
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to accept this Booking?
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleAcceptModel(false)}
                    className="px-4 py-2 cursor-pointer text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleAccept}
                    className="px-4 py-2 cursor-pointer bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                  >
                    Accept
                  </button>
                </div>
              </div>
            </div>
          )}

          {visibleDeleteModel && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-sm">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  Reject Booking
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to Reject this Booking?
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleDeleteModel(false)}
                    className="px-4 py-2 cursor-pointer text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleReject}
                    className="px-4 py-2 cursor-pointer bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          )}

          {visibleCompleteModel && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-sm">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  Complete Booking
                </h2>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to mark this booking as completed?
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCompleteModel(false)}
                    className="px-4 py-2 cursor-pointer text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleComplete}
                    className="px-4 py-2 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Complete
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default WorkerMyBookings;