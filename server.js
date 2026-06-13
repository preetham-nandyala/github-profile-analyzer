const app = require('./app');
const dotenv = require('dotenv');
const pool = require('./config/db');

dotenv.config();

const PORT = process.env.PORT || 5000;

// Verify Database Connection and Start Server
pool.getConnection()
    .then((connection) => {
        console.log('✅ Database connected successfully');
        connection.release();
        
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ Failed to connect to the database:', error.message);
        process.exit(1);
    });
