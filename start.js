const mongoose = require('mongoose');
const { spawn } = require('child_process');

// First, try to connect to MongoDB
console.log('Checking MongoDB connection...');

mongoose.connect('mongodb://127.0.0.1:27017/mobile-repair-shop')
    .then(() => {
        console.log('MongoDB Connected Successfully');
        console.log('Starting application...');
        
        // Start the main application
        const app = spawn('node', ['app.js'], { stdio: 'inherit' });
        
        app.on('error', (err) => {
            console.error('Failed to start application:', err);
            process.exit(1);
        });
        
        app.on('exit', (code, signal) => {
            if (code !== 0) {
                console.error(`Application process exited with code ${code}`);
            }
        });
    })
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        console.error('\nPlease make sure MongoDB is running on your system.');
        console.error('You can start MongoDB by running the MongoDB service or mongod command.');
        process.exit(1);
    }); 