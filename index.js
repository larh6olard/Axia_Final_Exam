import express from 'express';
import dotenv from 'dotenv';
import uploadRoutes from './routes/upload.route.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use('/api', uploadRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
