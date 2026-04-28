const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

const jwt = require("jsonwebtoken");

const defaultClientOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
];

const configuredClientOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const allowedOrigins = new Set([
  ...defaultClientOrigins,
  ...configuredClientOrigins,
]);

// Middleware
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);
app.use(express.json());
app.use(cookieParser());

// MongoDB Connection
const uri = process.env.MONGODB_URI;
mongoose
  .connect(uri)
  .then(() => console.log("MongoDB Connected..."))
  .catch((err) => console.log("MongoDB Connection Error:", err));

const User = require("./models/User");
const Ticket = require("./models/Ticket");
const Booking = require("./models/Booking");
const Payment = require("./models/Payment");

// Auth JWT
app.post("/jwt", (req, res) => {
  const user = req.body;
  const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "1h" });
  res
    .cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    })
    .send({ success: true });
});

app.post("/logout", (req, res) => {
  res
    .clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    })
    .send({ success: true });
});

// User API
app.post("/users", async (req, res) => {
  const user = req.body;
  const query = { email: user.email };
  const existingUser = await User.findOne(query);
  if (existingUser) {
    return res.send({ message: "user already exists", insertedId: null });
  }
  const result = await User.create(user);
  res.send(result);
});

app.get("/users/role/:email", async (req, res) => {
  const email = req.params.email;
  const user = await User.findOne({ email });
  res.send({ role: user?.role || "user", isFraud: user?.isFraud || false });
});

// Tickets API
app.get("/tickets/advertised", async (req, res) => {
  const result = await Ticket.find({
    verificationStatus: "approved",
    isAdvertised: true,
  }).limit(6);
  res.send(result);
});

app.get("/tickets/latest", async (req, res) => {
  const result = await Ticket.find({
    verificationStatus: "approved",
  })
    .sort({ createdAt: -1 })
    .limit(8);
  res.send(result);
});

app.get("/tickets", async (req, res) => {
  const { from, to, transportType, sort, page = 1, limit = 6 } = req.query;
  let query = { verificationStatus: "approved" };

  if (from || to) {
    query.$and = [];
    if (from) query.$and.push({ from: { $regex: from, $options: "i" } });
    if (to) query.$and.push({ to: { $regex: to, $options: "i" } });
  }

  if (transportType && transportType !== "All") {
    query.transportType = transportType;
  }

  const sortOptions = {};
  if (sort === "asc") sortOptions.price = 1;
  if (sort === "desc") sortOptions.price = -1;

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const result = await Ticket.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Ticket.countDocuments(query);

  res.send({ result, total, page: parseInt(page), limit: parseInt(limit) });
});

app.get("/tickets/:id", async (req, res) => {
  const id = req.params.id;
  const result = await Ticket.findById(id);
  res.send(result);
});

// Tickets API
app.get("/tickets/all", async (req, res) => {
  const result = await Ticket.find().sort({ createdAt: -1 });
  res.send(result);
});

app.patch("/tickets/status/:id", async (req, res) => {
  const id = req.params.id;
  const { status } = req.body;
  const result = await Ticket.findByIdAndUpdate(
    id,
    { verificationStatus: status },
    { new: true },
  );
  res.send(result);
});

app.patch("/tickets/advertise/:id", async (req, res) => {
  const id = req.params.id;
  const { isAdvertised } = req.body;

  if (isAdvertised) {
    const count = await Ticket.countDocuments({ isAdvertised: true });
    if (count >= 6) {
      return res
        .status(400)
        .send({ message: "Maximum 6 tickets can be advertised." });
    }
  }

  const result = await Ticket.findByIdAndUpdate(
    id,
    { isAdvertised },
    { new: true },
  );
  res.send(result);
});

// User Management API
app.get("/users/all", async (req, res) => {
  const result = await User.find().sort({ createdAt: -1 });
  res.send(result);
});

app.patch("/users/role/:id", async (req, res) => {
  const id = req.params.id;
  const { role } = req.body;
  const result = await User.findByIdAndUpdate(id, { role }, { new: true });
  res.send(result);
});

app.patch("/users/fraud/:id", async (req, res) => {
  const id = req.params.id;
  const { isFraud } = req.body;
  const result = await User.findByIdAndUpdate(id, { isFraud }, { new: true });
  res.send(result);
});

// Bookings API
app.post("/bookings", async (req, res) => {
  const booking = req.body;
  const result = await Booking.create(booking);
  res.send(result);
});

app.get("/bookings/user/:email", async (req, res) => {
  const email = req.params.email;
  const result = await Booking.find({ userEmail: email }).sort({
    createdAt: -1,
  });
  res.send(result);
});

app.get("/bookings/vendor/:email", async (req, res) => {
  const email = req.params.email;
  const result = await Booking.find({ vendorEmail: email }).sort({
    createdAt: -1,
  });
  res.send(result);
});

app.get("/bookings/:id", async (req, res) => {
  const id = req.params.id;
  const result = await Booking.findById(id);
  res.send(result);
});

app.patch("/bookings/status/:id", async (req, res) => {
  const id = req.params.id;
  const { status } = req.body;
  const result = await Booking.findByIdAndUpdate(id, { status }, { new: true });
  res.send(result);
});

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Payments API
app.post("/create-payment-intent", async (req, res) => {
  const { price } = req.body;
  const amount = parseInt(price * 100);
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount,
    currency: "usd",
    payment_method_types: ["card"],
  });
  res.send({ clientSecret: paymentIntent.client_secret });
});

app.post("/payments", async (req, res) => {
  const payment = req.body;
  const insertResult = await Payment.create(payment);

  // Update booking status to 'paid'
  const query = { _id: payment.bookingId };
  const updateBooking = await Booking.findByIdAndUpdate(query, {
    status: "paid",
    transactionId: payment.transactionId,
  });

  // Reduce ticket quantity
  const updateTicket = await Ticket.findByIdAndUpdate(payment.ticketId, {
    $inc: { quantity: -payment.quantity },
  });

  res.send({ insertResult, updateBooking, updateTicket });
});

app.get("/payments/user/:email", async (req, res) => {
  const email = req.params.email;
  const result = await Payment.find({ userEmail: email }).sort({
    createdAt: -1,
  });
  res.send(result);
});

app.get("/payments/vendor/:email", async (req, res) => {
  const email = req.params.email;
  const result = await Payment.find({ vendorEmail: email }).sort({
    createdAt: -1,
  });
  res.send(result);
});

app.get("/revenue/vendor/:email", async (req, res) => {
  const email = req.params.email;

  // Total Tickets Added
  const totalTicketsAdded = await Ticket.countDocuments({ vendorEmail: email });

  // Total Payments / Revenue
  const payments = await Payment.find({ vendorEmail: email });
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalTicketsSold = payments.length; // Each payment represents a ticket sale

  // Data for Charts (Example: revenue over last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentPayments = await Payment.find({
    vendorEmail: email,
    createdAt: { $gte: sevenDaysAgo },
  });

  // Group by date for chart
  const dailyRevenue = {};
  recentPayments.forEach((p) => {
    const date = new Date(p.createdAt).toLocaleDateString();
    dailyRevenue[date] = (dailyRevenue[date] || 0) + p.amount;
  });

  const chartData = Object.keys(dailyRevenue).map((date) => ({
    date,
    revenue: dailyRevenue[date],
  }));

  res.send({
    totalRevenue,
    totalTicketsSold,
    totalTicketsAdded,
    chartData,
  });
});

// Routes
app.get("/", (req, res) => {
  res.send("TicketBari Server is Running!");
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
