import React from 'react';
import { VehicleLayout, Passenger, Seat } from '@/lib/types';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface VehicleVisualizerProps {
  vehicle: VehicleLayout;
  passengers: Passenger[];
  currentStep: number;
}

export function VehicleVisualizer({ vehicle, passengers, currentStep }: VehicleVisualizerProps) {
  // Find passengers who have boarded up to the current step
  const boardedPassengers = passengers.filter(p => (p.boardingOrder || 999) <= currentStep);

  return (
    <div className="relative w-full h-[600px] bg-muted/20 border-2 border-black rounded-none p-8 flex items-center justify-center overflow-hidden">
      {/* Vehicle Body */}
      <div 
        className="relative bg-white border-4 border-black rounded-3xl shadow-xl"
        style={{
          width: '300px',
          height: '500px',
        }}
      >
        {/* Front Cab Area */}
        <div className="absolute top-0 left-0 w-full h-24 border-b-2 border-black/20 bg-gray-50 rounded-t-2xl" />
        
        {/* Steering Wheel */}
        <div className="absolute top-8 left-8 w-12 h-12 border-4 border-black rounded-full opacity-50" />

        {/* Seats Grid */}
        <div className="absolute top-28 left-0 w-full px-6 grid grid-cols-4 gap-4">
          {vehicle.seats.map((seat) => {
            const occupant = boardedPassengers.find(p => p.seatId === seat.id);
            
            // Determine grid position based on row/col
            // We need to map the logical row/col to CSS grid
            // Row 1 is front, Row 4 is back.
            // CSS Grid: Row 1 is top.
            
            return (
              <SeatComponent 
                key={seat.id} 
                seat={seat} 
                occupant={occupant} 
              />
            );
          })}
        </div>

        {/* Doors */}
        {vehicle.doors.map(door => (
          <div
            key={door.id}
            className={cn(
              "absolute bg-primary/20 border-2 border-dashed border-primary flex items-center justify-center text-xs font-bold text-primary uppercase tracking-tighter",
              door.type === 'sliding_right' && "right-[-10px] top-32 w-4 h-32 rounded-r-md writing-vertical",
              door.type === 'rear' && "bottom-[-10px] left-1/2 -translate-x-1/2 w-32 h-4 rounded-b-md"
            )}
          >
            {door.type === 'sliding_right' ? 'Entry' : 'Exit'}
          </div>
        ))}
      </div>
    </div>
  );
}

function SeatComponent({ seat, occupant }: { seat: Seat, occupant?: Passenger }) {
  // Calculate grid position manually for absolute control or use flex/grid
  // For simplicity in this prototype, we'll use inline styles for absolute positioning relative to a grid container
  // But CSS grid is easier.
  
  // Mapping logical rows to visual rows
  const visualRow = seat.row; 
  const visualCol = seat.col + 1; // 1-based for CSS grid

  return (
    <div 
      className={cn(
        "relative w-12 h-12 border-2 border-black rounded-md flex items-center justify-center transition-all duration-500",
        seat.isDriver ? "bg-gray-200" : "bg-white",
        occupant ? "bg-primary border-primary" : "hover:bg-gray-50"
      )}
      style={{
        gridRow: visualRow,
        gridColumn: visualCol,
        // Adjust for aisle gaps if needed (e.g. if col 2 is aisle, shift col 3 to 4)
        // For this prototype, we assume a packed grid for simplicity
      }}
    >
      <span className={cn(
        "text-[10px] font-mono font-bold",
        occupant ? "text-white" : "text-gray-400"
      )}>
        {occupant ? occupant.boardingOrder : seat.label.split('-')[1]}
      </span>
      
      {occupant && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-0 bg-primary rounded-sm"
        />
      )}
    </div>
  );
}
