import React, { useEffect, useState } from 'react';
import api from '../services/api';
import BookingCard from './BookingCard';
import ConfirmationModal from './ConfirmationModal';

const BookingList = ({ refreshTrigger, onEdit }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bookingToDelete, setBookingToDelete] = useState(null);

    const fetchBookings = async () => {
        try {
            const res = await api.get('/bookings');
            setBookings(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, [refreshTrigger]);

    const confirmDelete = (id) => {
        setBookingToDelete(id);
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        if (!bookingToDelete) return;
        try {
            await api.delete(`/bookings/${bookingToDelete}`);
            fetchBookings();
            setIsModalOpen(false);
            setBookingToDelete(null);
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="text-center p-10 text-gray-500">Loading bookings...</div>;

    if (bookings.length === 0) {
        return (
            <div className="text-center p-10 bg-white rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-500">No bookings found.</p>
            </div>
        );
    }

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookings.map((booking) => (
                    <BookingCard
                        key={booking._id}
                        booking={booking}
                        onEdit={onEdit}
                        onDelete={confirmDelete}
                    />
                ))}
            </div>

            <ConfirmationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Booking"
                message="Are you sure you want to delete this booking? This action cannot be undone."
            />
        </>
    );
};

export default BookingList;

