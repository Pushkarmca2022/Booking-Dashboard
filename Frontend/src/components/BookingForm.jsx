import React, { useState } from 'react';
import api from '../services/api';
import { Calendar, User, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';

const BookingForm = ({ onSuccess, onCancel, initialData }) => {
    const [formData, setFormData] = useState({
        customerName: '',
        date: '',
        service: 'Haircut',
        status: 'Pending',
        notes: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const services = ['Haircut', 'Coloring', 'Manicure', 'Pedicure', 'Massage'];
    const statuses = ['Pending', 'Confirmed', 'Cancelled'];

    React.useEffect(() => {
        if (initialData) {
            const dateObj = new Date(initialData.date);
            const dateString = dateObj.toISOString().slice(0, 16);

            setFormData({
                ...initialData,
                date: dateString
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (initialData) {
                await api.put(`/bookings/${initialData._id}`, formData);
            } else {
                await api.post('/bookings', formData);
            }
            onSuccess();
            setFormData({ customerName: '', date: '', service: 'Haircut', status: 'Pending', notes: '' });
        } catch (err) {
            console.error(err);
            setError('Failed to save booking.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <div className="relative rounded-md shadow-sm w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        name="customerName"
                        required
                        className="block w-full pl-10 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2.5 border box-border"
                        placeholder="e.g. Jane Doe"
                        value={formData.customerName}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date & Time</label>
                    <div className="relative rounded-md shadow-sm w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="datetime-local"
                            name="date"
                            required
                            className="block w-full pl-10 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2.5 border box-border"
                            value={formData.date}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                    <select
                        name="service"
                        className="block w-full border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2.5 border box-border"
                        value={formData.service}
                        onChange={handleChange}
                    >
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                    name="status"
                    className="block w-full border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2.5 border box-border"
                    value={formData.status}
                    onChange={handleChange}
                >
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                    name="notes"
                    rows={3}
                    className="block w-full border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2.5 border box-border"
                    placeholder="Add any special requests..."
                    value={formData.notes}
                    onChange={handleChange}
                />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-white text-gray-700 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                    >
                        Cancel
                    </button>
                )}
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 font-medium transition-colors disabled:opacity-50 shadow-sm"
                >
                    {loading ? 'Saving...' : 'Save Booking'}
                </button>
            </div>
        </form>
    );
};

export default BookingForm;
