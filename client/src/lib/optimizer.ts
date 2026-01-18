import { Passenger, VehicleLayout, BoardingStep, Seat } from './types';

/**
 * Optimizes boarding order based on "Back-to-Front" and "Window-to-Aisle" strategy.
 * This minimizes aisle interference and seat shuffling.
 */
export function optimizeBoarding(passengers: Passenger[], vehicle: VehicleLayout): { 
  passengers: Passenger[], 
  steps: BoardingStep[],
  efficiencyScore: number 
} {
  // 1. Assign seats to passengers
  // For this prototype, we'll assign sequentially to the optimal seat order.
  // In a real app, we might match passenger needs to specific seats.
  
  // Sort seats by priority:
  // Priority 1: Rearmost rows first (Row 4 -> Row 1)
  // Priority 2: Furthest from aisle (Window -> Middle -> Aisle)
  
  const sortedSeats = [...vehicle.seats]
    .filter(s => !s.isDriver) // Don't assign driver seat to passengers
    .sort((a, b) => {
      // Sort by Row descending (Back to Front)
      if (b.row !== a.row) return b.row - a.row;
      
      // Sort by Column (Window to Aisle)
      // Assuming aisle is on the right (higher col index) for most rows, 
      // but row 4 is full width.
      // Let's assume standard filling: Left (0) is window, Right (3) is window.
      // Aisle is typically between col 2 and door.
      
      // Simple heuristic: Fill from Left (0) to Right (max)
      return a.col - b.col;
    });

  // Assign passengers to sorted seats
  const assignedPassengers = passengers.map((p, index) => {
    if (index < sortedSeats.length) {
      return { ...p, seatId: sortedSeats[index].id, boardingOrder: index + 1 };
    }
    return p; // No seat available
  });

  // Generate steps
  const steps: BoardingStep[] = assignedPassengers.map((p, index) => {
    const seat = vehicle.seats.find(s => s.id === p.seatId);
    return {
      stepNumber: index + 1,
      passengerId: p.id,
      action: 'sit',
      targetSeatId: p.seatId,
      description: `${p.name} (${p.type}) boards and takes seat ${seat?.label} (Row ${seat?.row})`
    };
  });

  // Calculate efficiency score (mock calculation)
  // Real calculation would simulate time based on interference
  const efficiencyScore = 95; 

  return {
    passengers: assignedPassengers,
    steps,
    efficiencyScore
  };
}

export function generatePassengers(count: number): Passenger[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `p-${i + 1}`,
    type: 'adult',
    name: `Passenger ${i + 1}`,
    boardingSpeed: 5,
  }));
}
