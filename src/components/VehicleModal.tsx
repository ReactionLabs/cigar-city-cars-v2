'use client';

import { Vehicle } from '@/data/vehicles';
import Image from 'next/image';
import { useEffect, useState } from 'react';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export default function VehicleModal({ vehicle, onClose }: VehicleModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (vehicle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [vehicle]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!vehicle) return null;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(vehicle.price);

  const formattedMileage = new Intl.NumberFormat('en-US').format(vehicle.mileage);

  const specs = [
    { label: 'Mileage', value: `${formattedMileage} mi` },
    { label: 'Exterior', value: vehicle.exteriorColor },
    { label: 'Interior', value: vehicle.interiorColor },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Drivetrain', value: vehicle.drivetrain },
    { label: 'Engine', value: vehicle.engine },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: 'VIN', value: vehicle.vin },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-tobacco-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-cream-50 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-cream-100/90 rounded-full flex items-center justify-center text-tobacco-800 hover:bg-cream-200 transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Gallery */}
        <div className="relative aspect-video bg-tobacco-100">
          <Image
            src={vehicle.images[activeImage]}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
          {vehicle.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {vehicle.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === activeImage ? 'bg-cream-100' : 'bg-cream-100/50'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <span className="text-sm text-gold-600 font-medium">{vehicle.year}</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-tobacco-900">
                {vehicle.make} {vehicle.model}
              </h2>
              {vehicle.trim && (
                <p className="text-tobacco-600">{vehicle.trim}</p>
              )}
            </div>
            <div className="text-right">
              <div className="text-3xl md:text-4xl font-serif font-bold text-tobacco-900">
                {formattedPrice}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-tobacco-700 mb-6">{vehicle.description}</p>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {specs.map((spec) => (
              <div key={spec.label} className="bg-cream-100 p-3 rounded-sm">
                <div className="text-xs text-tobacco-500 uppercase tracking-wider mb-1">{spec.label}</div>
                <div className="text-sm font-semibold text-tobacco-900 truncate">{spec.value}</div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mb-8">
            <h3 className="font-serif text-lg font-semibold text-tobacco-900 mb-3">Key Features</h3>
            <div className="flex flex-wrap gap-2">
              {vehicle.features.map((feature) => (
                <span
                  key={feature}
                  className="bg-tobacco-100 text-tobacco-800 text-sm px-3 py-1 rounded-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-tobacco-200">
            <a href="tel:+18135551234" className="btn-primary flex-1 text-center">
              Call (813) 555-1234
            </a>
            <a href="sms:+18135551234" className="btn-secondary flex-1 text-center">
              Text Us
            </a>
            <a href="#contact" onClick={onClose} className="btn-secondary flex-1 text-center">
              Schedule Visit
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
