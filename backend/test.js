const mongoose = require('mongoose');
require('dotenv').config();

console.log('Testing backend setup...\n');
console.log('MongoDB URI:', process.env.MONGODB_URI);

async function test() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB connected!');
        
        // Test models
        const User = require('./src/models/User');
        const Task = require('./src/models/Task');
        console.log('✅ Models loaded!');
        
        mongoose.connection.close();
        console.log('\n✅ Backend setup complete!');
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

test();