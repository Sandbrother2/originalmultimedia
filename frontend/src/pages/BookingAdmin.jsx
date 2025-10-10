import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, CheckCircle, XCircle, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockBookings } from '../mock';

const BookingAdmin = () => {
  const [bookings, setBookings] = useState(mockBookings);
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === filterStatus);

  const updateBookingStatus = (id, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 'cancelled': return 'text-red-400 bg-red-400/10 border-red-400/30';
      case 'completed': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30';
      default: return 'text-white/60 bg-white/5 border-white/20';
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pb-16 px-6 md:px-20" style={{ paddingTop: '180px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Booking <span className="text-cyan-400">Management</span>
              </h1>
              <p className="text-xl text-white/85">Manage and track all booking requests</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-cyan-400 text-black font-semibold transition-all duration-400 hover:bg-cyan-300">
                Export Data
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/5 border border-white/10 p-6">
              <p className="text-white/60 text-sm mb-2">Total Bookings</p>
              <p className="text-3xl font-bold text-white">{bookings.length}</p>
            </div>
            <div className="bg-white/5 border border-green-400/20 p-6">
              <p className="text-white/60 text-sm mb-2">Confirmed</p>
              <p className="text-3xl font-bold text-green-400">
                {bookings.filter(b => b.status === 'confirmed').length}
              </p>
            </div>
            <div className="bg-white/5 border border-yellow-400/20 p-6">
              <p className="text-white/60 text-sm mb-2">Pending</p>
              <p className="text-3xl font-bold text-yellow-400">
                {bookings.filter(b => b.status === 'pending').length}
              </p>
            </div>
            <div className="bg-white/5 border border-cyan-400/20 p-6">
              <p className="text-white/60 text-sm mb-2">Completed</p>
              <p className="text-3xl font-bold text-cyan-400">
                {bookings.filter(b => b.status === 'completed').length}
              </p>
            </div>
          </div>

          {/* Filter */}
          <div className="mb-8">
            <div className="flex items-center gap-3 flex-wrap">
              <Filter className="text-white/60" size={20} />
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 transition-all duration-400 ${
                  filterStatus === 'all'
                    ? 'bg-cyan-400 text-black'
                    : 'bg-white/5 text-white border border-white/20 hover:border-cyan-400/50'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-4 py-2 transition-all duration-400 ${
                  filterStatus === 'pending'
                    ? 'bg-yellow-400 text-black'
                    : 'bg-white/5 text-white border border-white/20 hover:border-yellow-400/50'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilterStatus('confirmed')}
                className={`px-4 py-2 transition-all duration-400 ${
                  filterStatus === 'confirmed'
                    ? 'bg-green-400 text-black'
                    : 'bg-white/5 text-white border border-white/20 hover:border-green-400/50'
                }`}
              >
                Confirmed
              </button>
              <button
                onClick={() => setFilterStatus('completed')}
                className={`px-4 py-2 transition-all duration-400 ${
                  filterStatus === 'completed'
                    ? 'bg-cyan-400 text-black'
                    : 'bg-white/5 text-white border border-white/20 hover:border-cyan-400/50'
                }`}
              >
                Completed
              </button>
            </div>
          </div>

          {/* Bookings List */}
          <div className="space-y-6">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="bg-white/5 border border-white/10 p-6 transition-all duration-400 hover:border-cyan-400/50">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Client Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                          <User size={20} className="text-cyan-400" />
                          {booking.name}
                        </h3>
                        <div className="space-y-1 text-white/70 text-sm">
                          <p className="flex items-center gap-2">
                            <Mail size={16} />
                            {booking.email}
                          </p>
                          <p className="flex items-center gap-2">
                            <Phone size={16} />
                            {booking.phone}
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 border text-sm font-semibold ${getStatusColor(booking.status)}`}>
                        {booking.status.toUpperCase()}
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 mt-4">
                      <p className="text-white/60 text-sm mb-2">Service Requested:</p>
                      <p className="text-white font-semibold">{booking.service}</p>
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div>
                    <p className="text-white/60 text-sm mb-3">Booking Details</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-white">
                        <Calendar size={18} className="text-cyan-400" />
                        <span className="text-sm">{booking.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-white">
                        <Clock size={18} className="text-cyan-400" />
                        <span className="text-sm">{booking.time}</span>
                      </div>
                    </div>
                    {booking.message && (
                      <div className="mt-4">
                        <p className="text-white/60 text-xs mb-2">Notes:</p>
                        <p className="text-white/70 text-xs line-clamp-3">{booking.message}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div>
                    <p className="text-white/60 text-sm mb-3">Actions</p>
                    <div className="space-y-2">
                      {booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                            className="w-full px-4 py-2 bg-green-400/10 border border-green-400/30 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-400 text-sm font-semibold"
                          >
                            <CheckCircle size={16} className="inline mr-2" />
                            Confirm
                          </button>
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                            className="w-full px-4 py-2 bg-red-400/10 border border-red-400/30 text-red-400 hover:bg-red-400 hover:text-black transition-all duration-400 text-sm font-semibold"
                          >
                            <XCircle size={16} className="inline mr-2" />
                            Cancel
                          </button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'completed')}
                          className="w-full px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-400 text-sm font-semibold"
                        >
                          <CheckCircle size={16} className="inline mr-2" />
                          Mark Complete
                        </button>
                      )}
                      {(booking.status === 'completed' || booking.status === 'cancelled') && (
                        <div className="text-white/60 text-sm text-center py-4">
                          {booking.status === 'completed' ? 'Booking completed' : 'Booking cancelled'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredBookings.length === 0 && (
              <div className="text-center py-20">
                <p className="text-white/60 text-xl">No bookings found for this filter.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookingAdmin;
