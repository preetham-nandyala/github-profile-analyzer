const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

async function initializeDatabase() {
    try {
        console.log('Connecting to MySQL server...');
        // Connect WITHOUT specifying the database, so we can create it
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            ssl: process.env.DB_HOST !== 'localhost' ? { minVersion: 'TLSv1.2', rejectUnauthorized: true } : undefined
        });

        console.log('Reading schema.sql...');
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        
        // Split SQL statements
        const statements = schema.split(';').filter(stmt => stmt.trim() !== '');

        for (let statement of statements) {
            console.log(`Executing: ${statement.trim().substring(0, 50)}...`);
            await connection.query(statement);
        }

        console.log('✅ Database and tables created successfully!');
        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error initializing database:', error.message);
        process.exit(1);
    }
}

initializeDatabase();
