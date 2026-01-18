export type PassengerType = 'adult' | 'child' | 'elderly' | 'mobility_impaired';

export interface Passenger {
  id: string;
  type: PassengerType;
  name: string;
  boardingSpeed: number; // seconds to board and settle
  seatId?: string;
  boardingOrder?: number;
}

export interface Seat {
  id: string;
  row: number;
  col: number; // 0 is driver side, increasing towards passenger side
  isDriver: boolean;
  isOccupied: boolean;
  passengerId?: string;
  type: 'single' | 'bench_left' | 'bench_right' | 'bench_full';
  label: string;
}

export interface Door {
  id: string;
  type: 'front_left' | 'front_right' | 'sliding_right' | 'rear';
  position: { x: number; y: number }; // Relative coordinates for visualization
  width: number;
}

export interface VehicleLayout {
  id: string;
  name: string;
  make: string;
  model: string;
  year: number;
  // Sub-model specifics
  trim?: string; // e.g., "XLT", "XL"
  roofHeight?: 'low' | 'medium' | 'high';
  wheelbase?: 'regular' | 'long' | 'extended';
  bodyStyle?: 'wagon' | 'cargo' | 'cutaway';
  
  capacity: number;
  seats: Seat[];
  doors: Door[];
  dimensions: {
    width: number; // inches
    length: number; // inches
    interiorWidth: number; // inches
  };
}

export interface BoardingStep {
  stepNumber: number;
  passengerId: string;
  action: 'enter' | 'move_to_seat' | 'sit';
  targetSeatId?: string;
  description: string;
}

export interface SimulationState {
  passengers: Passenger[];
  vehicle: VehicleLayout;
  steps: BoardingStep[];
  currentStepIndex: number;
  isPlaying: boolean;
  efficiencyScore: number; // 0-100
  totalTime: number; // seconds
}
