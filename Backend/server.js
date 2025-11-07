import 'dotenv/config.js';
import express from 'express';
import cors from 'cors';
import ConnectDb from './config/db.js';
import FoodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

const app = express();
const port = 4000;

// ✅ Allow both frontend and admin
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
ConnectDb();

// Routes
app.use('/api/food', FoodRouter);
app.use('/api/user', userRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
app.use('/images', express.static('uploads'));

app.get('/', (req, res) => {
  res.send("Api is working");
});

app.listen(port, () => {
  console.log(`✅ Server started on http://localhost:${port}`);
});
