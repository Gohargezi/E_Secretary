import app from './app.js';
import { testDBConnection } from './db/testConnection.js';

const startServer = async () => {
    const isConnected = await testDBConnection();
    if (!isConnected) {
        console.error('Cannot start server: DB connection failed');
        process.exit(1);
    }

    app.listen(4000, () => {
        console.log('Server running on port 4000');
    });
};
startServer();
