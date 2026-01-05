const bookingController = require('../controllers/bookingController');

const bookingBodySchema = {
    type: 'object',
    required: ['customerName', 'date', 'service', 'status'],
    properties: {
        customerName: { type: 'string', example: 'John Doe' },
        date: { type: 'string', example: '2023-10-27T10:00:00Z' },
        service: {
            type: 'string',
            enum: ['Haircut', 'Coloring', 'Manicure', 'Pedicure', 'Massage'],
            example: 'Haircut'
        },
        status: {
            type: 'string',
            enum: ['Pending', 'Confirmed', 'Cancelled'],
            default: 'Pending',
            example: 'Pending'
        },
        notes: { type: 'string', example: 'First time customer' }
    }
};

const bookingResponseSchema = {
    type: 'object',
    properties: {
        _id: { type: 'string' },
        customerName: { type: 'string' },
        date: { type: 'string', format: 'date-time' },
        service: { type: 'string' },
        status: { type: 'string' },
        notes: { type: 'string' },
        createdAt: { type: 'string', format: 'date-time' },
        updatedAt: { type: 'string', format: 'date-time' },
        __v: { type: 'number' }
    }
};

const routes = async (fastify, options) => {


    fastify.get('/bookings', {
        schema: {
            tags: ['Bookings'],
            summary: 'Get all bookings',
            description: 'Retrieve a list of all bookings',
            response: {
                200: {
                    description: 'Successful response',
                    type: 'array',
                    items: bookingResponseSchema
                }
            }
        }
    }, bookingController.getAllBookings);

    // POST /bookings
    fastify.post('/bookings', {
        schema: {
            tags: ['Bookings'],
            summary: 'Create a new booking',
            description: 'Create a new booking with the provided details',
            body: bookingBodySchema,
            response: {
                201: {
                    description: 'Booking created successfully',
                    ...bookingResponseSchema
                }
            }
        }
    }, bookingController.createBooking);

    // PUT /bookings/:id
    fastify.put('/bookings/:id', {
        schema: {
            tags: ['Bookings'],
            summary: 'Update a booking',
            description: 'Update an existing booking by its ID',
            params: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: 'Booking ID' }
                }
            },
            body: bookingBodySchema,
            response: {
                200: {
                    description: 'Booking updated successfully',
                    ...bookingResponseSchema
                },
                404: {
                    description: 'Booking not found',
                    type: 'object',
                    properties: {
                        message: { type: 'string', example: 'Booking not found' }
                    }
                }
            }
        }
    }, bookingController.updateBooking);

    // DELETE /bookings/:id
    fastify.delete('/bookings/:id', {
        schema: {
            tags: ['Bookings'],
            summary: 'Delete a booking',
            description: 'Delete a booking by its ID',
            params: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: 'Booking ID' }
                }
            },
            response: {
                200: {
                    description: 'Booking deleted successfully',
                    type: 'object',
                    properties: {
                        message: { type: 'string', example: 'Booking deleted' }
                    }
                },
                404: {
                    description: 'Booking not found',
                    type: 'object',
                    properties: {
                        message: { type: 'string', example: 'Booking not found' }
                    }
                }
            }
        }
    }, bookingController.deleteBooking);
};

module.exports = routes;
