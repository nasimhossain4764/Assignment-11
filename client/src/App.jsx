import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import AllTickets from './pages/AllTickets'
import TicketDetails from './pages/TicketDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import PrivateRoute from './routes/PrivateRoute'
import DashboardLayout from './layouts/DashboardLayout'
import Profile from './pages/Dashboard/Profile'
import MyBookedTickets from './pages/Dashboard/MyBookedTickets'
import TransactionHistory from './pages/Dashboard/TransactionHistory'
import AddTicket from './pages/Dashboard/AddTicket'
import MyAddedTickets from './pages/Dashboard/MyAddedTickets'
import RequestedBookings from './pages/Dashboard/RequestedBookings'
import RevenueOverview from './pages/Dashboard/RevenueOverview'
import ManageTickets from './pages/Dashboard/ManageTickets'
import ManageUsers from './pages/Dashboard/ManageUsers'
import AdvertiseTickets from './pages/Dashboard/AdvertiseTickets'
import PaymentPage from './pages/Dashboard/PaymentPage'
import AdminRoute from './routes/AdminRoute'
import VendorRoute from './routes/VendorRoute'

function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="all-tickets" element={<AllTickets />} />
          <Route path="ticket/:id" element={<PrivateRoute><TicketDetails /></PrivateRoute>} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route path="dashboard" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
          <Route index element={<Navigate to="/dashboard/profile" replace />} />
          <Route path="profile" element={<Profile />} />

          {/* User Routes */}
          <Route path="my-booked-tickets" element={<MyBookedTickets />} />
          <Route path="transactions" element={<TransactionHistory />} />
          <Route path="payment/:id" element={<PaymentPage />} />

          {/* Vendor Routes */}
          <Route path="add-ticket" element={<VendorRoute><AddTicket /></VendorRoute>} />
          <Route path="my-added-tickets" element={<VendorRoute><MyAddedTickets /></VendorRoute>} />
          <Route path="requested-bookings" element={<VendorRoute><RequestedBookings /></VendorRoute>} />
          <Route path="revenue" element={<VendorRoute><RevenueOverview /></VendorRoute>} />

          {/* Admin Routes */}
          <Route path="manage-tickets" element={<AdminRoute><ManageTickets /></AdminRoute>} />
          <Route path="manage-users" element={<AdminRoute><ManageUsers /></AdminRoute>} />
          <Route path="advertise-tickets" element={<AdminRoute><AdvertiseTickets /></AdminRoute>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
