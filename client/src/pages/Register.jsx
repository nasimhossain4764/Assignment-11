import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import SocialLogin from '../components/SocialLogin';
import { Mail, Lock, User, Image, UserPlus } from 'lucide-react';
import useAxiosPublic from '../hooks/useAxiosPublic';

const Register = () => {
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  const onSubmit = (data) => {
    // Password Validation (Criteria: Uppercase, Lowercase, 6+ chars)
    const password = data.password;
    if (!/(?=.*[A-Z])(?=.*[a-z]).{6,}/.test(password)) {
      toast.error("Password must have Uppercase, Lowercase and at least 6 characters");
      return;
    }

    createUser(data.email, data.password)
      .then(result => {
        updateUserProfile(data.name, data.photo)
          .then(() => {
            const userInfo = {
              name: data.name,
              email: data.email,
              photo: data.photo,
              role: 'user'
            }
            axiosPublic.post('/users', userInfo)
              .then(res => {
                if (res.data.insertedId || res.data.message === 'user already exists') {
                  toast.success('Registration Successful!');
                  navigate("/");
                }
              })
          })
      })
      .catch(error => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md glass p-8 rounded-2xl my-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Create Account</h2>
          <p className="text-slate-500 mt-2">Join TicketBari today</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                {...register("name", { required: "Name is required" })}
                type="text"
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              />
            </div>
            {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
          </div>

          {/* Photo URL */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Photo URL</label>
            <div className="relative">
              <Image className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                {...register("photo", { required: "Photo URL is required" })}
                type="text"
                placeholder="https://example.com/photo.jpg"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              />
            </div>
            {errors.photo && <span className="text-red-500 text-xs mt-1">{errors.photo.message}</span>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                {...register("email", { required: "Email is required" })}
                type="email"
                placeholder="john@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              />
            </div>
            {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "Length must be at least 6 characters" }
                })}
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              />
            </div>
            {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg">
            <UserPlus size={20} /> Register
          </button>
        </form>

        <SocialLogin />

        <p className="text-center mt-8 text-slate-600 dark:text-slate-400">
          Already have an account? <Link to="/login" className="text-primary-600 font-semibold hover:underline">Login Now</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
