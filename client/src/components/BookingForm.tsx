import React, { useState } from 'react';
import { SlotItem, BookingFormData } from '../types/booking';
import { User, Car, Shield, ArrowRight } from 'lucide-react';

interface BookingFormProps {
  selectedSlot: SlotItem;
  selectedDate: string;
  onReview: (formData: BookingFormData) => void;
  onCancelSelection: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  selectedSlot,
  selectedDate,
  onReview,
  onCancelSelection,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    mobileNumber: '',
    email: '',
    carBrand: '',
    carModel: '',
    vehicleRegistrationNumber: '',
    additionalInstructions: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: keyof BookingFormData, value: string): string => {
    switch (field) {
      case 'customerName':
        if (!value.trim()) return 'Full name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'mobileNumber': {
        const cleaned = value.replace(/[^0-9]/g, '');
        if (!cleaned) return 'Mobile number is required';
        if (cleaned.length !== 10) return 'Please enter a valid 10-digit mobile number';
        return '';
      }
      case 'email':
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'carBrand':
        if (!value.trim()) return 'Vehicle brand is required';
        return '';
      case 'carModel':
        if (!value.trim()) return 'Vehicle model is required';
        return '';
      case 'vehicleRegistrationNumber':
        if (!value.trim()) return 'Vehicle registration number is required';
        if (value.trim().length < 4) return 'Please enter a valid registration number';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (field: keyof BookingFormData, value: string) => {
    let sanitized = value;
    if (field === 'vehicleRegistrationNumber') {
      sanitized = value.toUpperCase();
    }
    setFormData((prev) => ({ ...prev, [field]: sanitized }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, sanitized) }));
    }
  };

  const handleBlur = (field: keyof BookingFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, formData[field] || '') }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {
      customerName: validateField('customerName', formData.customerName),
      mobileNumber: validateField('mobileNumber', formData.mobileNumber),
      email: validateField('email', formData.email),
      carBrand: validateField('carBrand', formData.carBrand),
      carModel: validateField('carModel', formData.carModel),
      vehicleRegistrationNumber: validateField('vehicleRegistrationNumber', formData.vehicleRegistrationNumber),
    };

    setErrors(newErrors);
    setTouched({
      customerName: true,
      mobileNumber: true,
      email: true,
      carBrand: true,
      carModel: true,
      vehicleRegistrationNumber: true,
    });

    const hasErrors = Object.values(newErrors).some((err) => err !== '');
    if (!hasErrors) {
      onReview(formData);
    }
  };

  return (
    <div className="w-full mt-10 p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 shadow-2xl relative overflow-hidden">
      {/* Decorative Top Accent Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-electric to-transparent opacity-80" />

      {/* Selected Slot Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-neutral-800 gap-4">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-electric">
            STEP 2 OF 2 &bull; APPOINTMENT RESERVATION
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold uppercase tracking-tight text-white mt-1">
            ENTER CLIENT & VEHICLE DETAILS
          </h2>
        </div>

        {/* Selected Slot Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-surface-card border border-electric/40 text-xs">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 block">SELECTED APPOINTMENT</span>
            <span className="text-white font-bold font-mono">
              {selectedDate} &bull; {selectedSlot.time} ({selectedSlot.label})
            </span>
          </div>
          <button
            type="button"
            onClick={onCancelSelection}
            className="text-xs text-gray-400 hover:text-white underline ml-2"
          >
            Change
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information Grid */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-3 flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-electric" />
            <span>Customer Contact Information</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Full Name <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Aryan Sharma"
                  value={formData.customerName}
                  onChange={(e) => handleChange('customerName', e.target.value)}
                  onBlur={() => handleBlur('customerName')}
                  className={`w-full bg-neutral-900/90 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.customerName && touched.customerName
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-neutral-700 focus:border-electric'
                  }`}
                />
              </div>
              {errors.customerName && touched.customerName && (
                <p className="text-[11px] text-red-400 mt-1">{errors.customerName}</p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Mobile Number <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 text-xs">
                  +91
                </div>
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="9876543210"
                  value={formData.mobileNumber}
                  onChange={(e) => handleChange('mobileNumber', e.target.value)}
                  onBlur={() => handleBlur('mobileNumber')}
                  className={`w-full bg-neutral-900/90 border rounded-lg pl-11 pr-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.mobileNumber && touched.mobileNumber
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-neutral-700 focus:border-electric'
                  }`}
                />
              </div>
              {errors.mobileNumber && touched.mobileNumber && (
                <p className="text-[11px] text-red-400 mt-1">{errors.mobileNumber}</p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Email Address <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="aryan@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  className={`w-full bg-neutral-900/90 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.email && touched.email
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-neutral-700 focus:border-electric'
                  }`}
                />
              </div>
              {errors.email && touched.email && (
                <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>
              )}
            </div>
          </div>
        </div>

        {/* Vehicle Information Grid */}
        <div className="pt-4 border-t border-neutral-850">
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-3 flex items-center gap-2">
            <Car className="w-3.5 h-3.5 text-electric" />
            <span>Vehicle Specifications</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Car Brand */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Vehicle Make / Brand <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Porsche, BMW, Mercedes"
                value={formData.carBrand}
                onChange={(e) => handleChange('carBrand', e.target.value)}
                onBlur={() => handleBlur('carBrand')}
                className={`w-full bg-neutral-900/90 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.carBrand && touched.carBrand
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-neutral-700 focus:border-electric'
                }`}
              />
              {errors.carBrand && touched.carBrand && (
                <p className="text-[11px] text-red-400 mt-1">{errors.carBrand}</p>
              )}
            </div>

            {/* Car Model */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Vehicle Model <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. 911 GT3 / M3"
                value={formData.carModel}
                onChange={(e) => handleChange('carModel', e.target.value)}
                onBlur={() => handleBlur('carModel')}
                className={`w-full bg-neutral-900/90 border rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.carModel && touched.carModel
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-neutral-700 focus:border-electric'
                }`}
              />
              {errors.carModel && touched.carModel && (
                <p className="text-[11px] text-red-400 mt-1">{errors.carModel}</p>
              )}
            </div>

            {/* Vehicle Registration Number */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Registration Number <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. MH 12 AB 1234"
                value={formData.vehicleRegistrationNumber}
                onChange={(e) => handleChange('vehicleRegistrationNumber', e.target.value)}
                onBlur={() => handleBlur('vehicleRegistrationNumber')}
                className={`w-full bg-neutral-900/90 border rounded-lg px-3.5 py-2.5 text-sm text-white font-mono uppercase placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.vehicleRegistrationNumber && touched.vehicleRegistrationNumber
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-neutral-700 focus:border-electric'
                }`}
              />
              {errors.vehicleRegistrationNumber && touched.vehicleRegistrationNumber && (
                <p className="text-[11px] text-red-400 mt-1">{errors.vehicleRegistrationNumber}</p>
              )}
            </div>
          </div>
        </div>

        {/* Additional Instructions (Optional) */}
        <div className="pt-2">
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Additional Requests or Specific Care Instructions (Optional)
          </label>
          <textarea
            rows={2}
            placeholder="e.g. Special attention to matte wrap, ceramic coat maintenance, delicate interior leather..."
            value={formData.additionalInstructions}
            onChange={(e) => handleChange('additionalInstructions', e.target.value)}
            className="w-full bg-neutral-900/90 border border-neutral-700 focus:border-electric rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Payment Policy Notice Box (Strictly Pay At Business) */}
        <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 flex items-start gap-3">
          <Shield className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-gray-300">
            <span className="font-semibold text-white uppercase tracking-wider block mb-0.5">
              Payment Method: Pay at Business Location
            </span>
            <span>
              No online payment required today. Your appointment is confirmed immediately, and payment can be made at our business location upon arrival.
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancelSelection}
            className="w-full sm:w-auto px-6 py-3 rounded-lg text-xs uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
          >
            Cancel Selection
          </button>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-electric hover:bg-electric-glow text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all shadow-glow-electric hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <span>REVIEW APPOINTMENT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};
