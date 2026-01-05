import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export const useBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchBookings = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get('/bookings');
            setBookings(res.data);
            setError(null);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createBooking = async (data) => {
        try {
            await api.post('/bookings', data);
            await fetchBookings();
            return true;
        } catch (err) {
            setError(err);
            return false;
        }
    };

    const deleteBooking = async (id) => {
        try {
            await api.delete(`/bookings/${id}`);
            await fetchBookings();
            return true;
        } catch (err) {
            setError(err);
            return false;
        }
    };

    useEffect(() => {
        fetchBookings();
    }, [fetchBookings]);

    return { bookings, loading, error, refresh: fetchBookings, createBooking, deleteBooking };
};
