const Booking = require('../models/Booking');

exports.getAllBookings = async (req, reply) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        return bookings;
    } catch (err) {
        throw err;
    }
};

exports.createBooking = async (req, reply) => {
    try {
        const booking = new Booking(req.body);
        await booking.save();
        reply.code(201).send(booking);
    } catch (err) {
        throw err;
    }
};

exports.updateBooking = async (req, reply) => {
    try {
        const id = req.params.id;
        const booking = await Booking.findByIdAndUpdate(id, req.body, { new: true });
        if (!booking) {
            reply.code(404).send({ message: 'Booking not found' });
            return;
        }
        return booking;
    } catch (err) {
        throw err;
    }
};

exports.deleteBooking = async (req, reply) => {
    try {
        const id = req.params.id;
        const result = await Booking.findByIdAndDelete(id);
        if (!result) {
            reply.code(404).send({ message: 'Booking not found' });
            return;
        }
        return { message: 'Booking deleted' };
    } catch (err) {
        throw err;
    }
};
