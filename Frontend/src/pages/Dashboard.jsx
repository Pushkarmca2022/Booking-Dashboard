import React, { useState } from 'react';
import BookingList from '../components/BookingList';
import BookingForm from '../components/BookingForm';

import { PlusCircle } from 'lucide-react';

const Dashboard = () => {
    const [refresh, setRefresh] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [editingBooking, setEditingBooking] = useState(null);

    const handleSuccess = () => {
        setRefresh(prev => prev + 1);
        setShowForm(false);
        setEditingBooking(null);
    };

    const handleEdit = (booking) => {
        setEditingBooking(booking);
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingBooking(null);
    };

    const handleCreateNew = () => {
        setEditingBooking(null);
        setShowForm(true);
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-10">


            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">



                {/* Tabs & Actions */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 border-b border-gray-200 pb-2">

                    <div className="mt-4 sm:mt-0">
                        <button
                            onClick={showForm ? handleCancel : handleCreateNew}
                            className="flex items-center text-sm text-indigo-600 font-medium hover:text-indigo-800"
                        >
                            <PlusCircle className="mr-1 h-4 w-4" />
                            {showForm ? 'Close Form' : 'New Booking'}
                        </button>
                    </div>
                </div>

                {/* Form Section */}
                {showForm && (
                    <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">{editingBooking ? 'Edit Booking' : 'New Booking'}</h3>
                            <button onClick={handleCancel} className="text-gray-400 hover:text-gray-600">
                                Close
                            </button>
                        </div>
                        <BookingForm
                            onSuccess={handleSuccess}
                            onCancel={handleCancel}
                            initialData={editingBooking}
                        />
                    </div>
                )}

                {/* Content Area */}
                <BookingList refreshTrigger={refresh} onEdit={handleEdit} />

            </main>
        </div>
    );
};

export default Dashboard;
