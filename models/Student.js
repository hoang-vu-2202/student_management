const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required: true,
        unique: true
    },
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    class: {
        type: String,
        required: true
    },
    faculty: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    gpa: {
        type: Number,
        required: true,
        min: 0,
        max: 4
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Student', studentSchema);
