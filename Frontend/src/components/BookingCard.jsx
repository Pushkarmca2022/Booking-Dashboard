import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const BookingCard = ({ booking, onEdit, onDelete }) => {
    const dateObj = new Date(booking.date);
    const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
    const timeStr = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
            <div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{booking.customerName}</h3>
                <div className="text-sm text-gray-400 mb-1">Service</div>
                <div className="text-gray-700 font-medium mb-4">{booking.service}</div>

                <div className="flex justify-between items-center mb-6">
                    <div>
                        <div className="text-xs text-gray-400 mb-1">Date</div>
                        <div className="flex items-center text-sm font-medium text-gray-700">
                            {dateStr}
                        </div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-400 mb-1 text-right">Time</div>
                        <div className="flex items-center text-sm font-medium text-gray-700">
                            {timeStr}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-3 mt-auto">
                <button
                    onClick={() => onEdit(booking)}
                    className="flex-1 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 font-medium text-sm py-2 px-4 rounded-lg transition-colors"
                >
                    Update Booking
                </button>
                <button
                    onClick={() => onDelete(booking._id)}
                    className="text-gray-500 hover:text-red-600 font-medium text-sm py-2 px-3 transition-colors"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default BookingCard;
