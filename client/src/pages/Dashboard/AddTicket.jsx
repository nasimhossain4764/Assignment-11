import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import {
  Tag, MapPin, Bus, Train, Plane, Anchor,
  DollarSign, Hash, Calendar, Clock, ImagePlus, CheckCircle
} from 'lucide-react';

const IMGBB_API_KEY = "67f1396a58a69a988d84429e782ea700"; // Sample key (usually should be in env)

const AddTicket = () => {
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const perksOptions = ["AC", "Breakfast", "Wifi", "Sleeper", "Water", "Snacks", "Waitroom"];

  const onSubmit = async (data) => {
    try {
      // Upload Image to ImgBB
      const formData = new FormData();
      formData.append('image', data.image[0]);

      const imgRes = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body: formData
      });
      const imgData = await imgRes.json();

      if (imgData.success) {
        const ticketData = {
          title: data.title,
          from: data.from,
          to: data.to,
          transportType: data.transportType,
          price: parseFloat(data.price),
          quantity: parseInt(data.quantity),
          departureDate: data.departureDate,
          departureTime: data.departureTime,
          perks: data.perks || [],
          image: imgData.data.url,
          vendorName: user.displayName,
          vendorEmail: user.email,
          verificationStatus: 'pending',
          isAdvertised: false
        };

        const res = await axiosPublic.post('/tickets/add', ticketData);
        if (res.data.insertedId || res.data._id) {
          toast.success("Ticket added successfully! Waiting for admin approval.");
          navigate('/dashboard/my-added-tickets');
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add ticket. Check your connection.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Add New Ticket</h1>
        <p className="text-slate-500">Create a new travel schedule for passengers.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="glass p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Ticket Title</label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
              <input
                {...register("title", { required: true })}
                type="text"
                placeholder="Example: Ena Transport AC - DHK to CTG"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* From & To */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">From (Location)</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
              <input
                {...register("from", { required: true })}
                type="text"
                placeholder="Origin City"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">To (Location)</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-500" size={18} />
              <input
                {...register("to", { required: true })}
                type="text"
                placeholder="Destination City"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Transport Type & Price */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Transport Type</label>
            <select
              {...register("transportType", { required: true })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="Bus">Bus</option>
              <option value="Train">Train</option>
              <option value="Launch">Launch</option>
              <option value="Plane">Plane</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Price per Unit ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500" size={18} />
              <input
                {...register("price", { required: true })}
                type="number"
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Quantity & Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Total Tickets (Seats)</label>
            <div className="relative">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-500" size={18} />
              <input
                {...register("quantity", { required: true })}
                type="number"
                placeholder="Quantity"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Departure Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
              <input
                {...register("departureDate", { required: true })}
                type="date"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Time & Image */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Departure Time</label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
              <input
                {...register("departureTime", { required: true })}
                type="time"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Ticket Cover Image</label>
            <div className="relative">
              <ImagePlus className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" size={18} />
              <input
                {...register("image", { required: true })}
                type="file"
                accept="image/*"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 outline-none focus:ring-2 focus:ring-primary-500 file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
              />
            </div>
          </div>

          {/* Vendor (Readonly) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Vendor Name</label>
            <input type="text" readOnly value={user?.displayName || ''} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 outline-none opacity-70" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Vendor Email</label>
            <input type="text" readOnly value={user?.email || ''} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 outline-none opacity-70" />
          </div>

          {/* Perks */}
          <div className="md:col-span-2 space-y-4 pt-4">
            <label className="text-xs font-bold text-slate-500 uppercase">Ticket Perks</label>
            <div className="flex flex-wrap gap-4">
              {perksOptions.map(perk => (
                <label key={perk} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    {...register("perks")}
                    value={perk}
                    type="checkbox"
                    className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary-600 transition-colors">{perk}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="btn btn-primary px-12 py-4 text-lg font-bold flex items-center gap-2">
            <CheckCircle size={20} /> Add Ticket
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTicket;
