 const express = require('express');
 const dotenv = require('dotenv');
 const morgan = require('morgan');
 const helmet = require('helmet');
 const cors = require('cors');

 
 const connectDB = require('./config/db');
 const itemsRouter = require('./routes/items');
 const notFound = require('./middleware/notFound');
 const errorHandler = require('./middleware/errorHandler');
 dotenv.config();
 // connect to MongoDB
 connectDB();
 const app = express();
 const PORT = process.env.PORT || 5000;
 // middlewares
 app.use(helmet());
 app.use(cors());
 app.use(express.json());
 if (process.env.NODE_ENV !== 'production') {
 app.use(morgan('dev'));
 }
 // routes
app.use('/api/items', itemsRouter);
 // health check
 app.get('/', (req, res) => res.json({ message: 'API is running' }));
 // 404 + error handlers
 app.use(notFound);
 app.use(errorHandler);
 // start server
 app.listen(PORT, () => {
 console.log(`Server running on port http://localhost:${PORT} (env: ${process.env.NODE_ENV})`);
 });