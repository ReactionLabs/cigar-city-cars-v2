'use client';

import { useState } from 'react';
import { vehicles, Vehicle } from '@/data/vehicles';
import VehicleCard from './VehicleCard';
import VehicleModal from './VehicleModal';

export default function Inventory() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  return (
    <section id="inventory" className="py-20 md:py-28 bg-cream-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px bg-gold-500"></div>
            <span className="text-gold-600 font-medium tracking-widest text-sm uppercase">Our Collection</span>
            <div className="w-12 h-px bg-gold-500"></div>
          </div>
          <h2 className="section-title">Current Inventory</h2>
          <p className="text-tobacco-600 max-w-2xl mx-auto">
            Each vehicle in our collection is hand-selected for quality, condition, and value. 
            We believe in selling cars we&apos;d proudly drive ourselves.
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelect={setSelectedVehicle}
            />
          ))}
        </div>

        {/* Vehicle Modal */}
        <VehicleModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      </div>
    </section>
  );
}
