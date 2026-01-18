import { VehicleLayout, Seat, Door } from './types';

// 2016 Ford Transit 350 Wagon 12-Passenger Configuration
// Based on research: 
// Row 1: Driver + Passenger (2)
// Row 2: 3-seater or 2-seater (we'll use 3-seater for max capacity scenarios, or 2-seater for aisle access)
// Row 3: 2-seater + 1-seater (aisle)
// Row 4: 2-seater + 1-seater (aisle)
// Row 5: 4-seater bench (rear)
// Total: 2 + 3 + 3 + 4 = 12? No, standard 12 pax is:
// Front: 2
// Row 2: 3
// Row 3: 3
// Row 4: 4
// Total: 12.

// Let's refine based on the forum post:
// "The 12 passenger is the base seating... 15 passenger for the extended model."
// 12 Passenger Layout typically:
// Row 1: Driver (1), Passenger (2)
// Row 2: 3 seats (3, 4, 5)
// Row 3: 3 seats (6, 7, 8)
// Row 4: 4 seats (9, 10, 11, 12)
// Wait, that's 2+3+3+4 = 12.

export const transit350Wagon2016: VehicleLayout = {
  id: 'ford-transit-350-2016-12pax',
  name: 'Ford Transit 350 Wagon (12 Pax)',
  make: 'Ford',
  model: 'Transit 350',
  year: 2016,
  trim: 'XLT',
  roofHeight: 'low',
  wheelbase: 'regular', // 148" WB
  bodyStyle: 'wagon',
  capacity: 12,
  dimensions: {
    width: 81.3, // inches (excluding mirrors)
    length: 237.6, // inches (Regular Wheelbase Long Body)
    interiorWidth: 69.0, // approx interior width
  },
  doors: [
    {
      id: 'door-sliding',
      type: 'sliding_right',
      position: { x: 60, y: 10 }, // Visualization coordinates
      width: 51.2, // inches
    },
    {
      id: 'door-rear',
      type: 'rear',
      position: { x: 50, y: 100 },
      width: 61.7,
    }
  ],
  seats: [
    // Row 1 (Front)
    { id: 's1', row: 1, col: 0, isDriver: true, isOccupied: false, type: 'single', label: 'Driver' },
    { id: 's2', row: 1, col: 3, isDriver: false, isOccupied: false, type: 'single', label: 'Front Pax' },
    
    // Row 2
    // 3 seats bench
    { id: 's3', row: 2, col: 0, isDriver: false, isOccupied: false, type: 'single', label: '2-Left' },
    { id: 's4', row: 2, col: 1, isDriver: false, isOccupied: false, type: 'single', label: '2-Mid' },
    { id: 's5', row: 2, col: 2, isDriver: false, isOccupied: false, type: 'single', label: '2-Right' },
    
    // Row 3
    // 3 seats bench (often 2+1 with aisle gap, but for 12 pax usually 3 across with aisle on right)
    // Actually, standard transit layout usually has aisle on the right for rows 2-4.
    { id: 's6', row: 3, col: 0, isDriver: false, isOccupied: false, type: 'single', label: '3-Left' },
    { id: 's7', row: 3, col: 1, isDriver: false, isOccupied: false, type: 'single', label: '3-Mid' },
    { id: 's8', row: 3, col: 2, isDriver: false, isOccupied: false, type: 'single', label: '3-Right' },

    // Row 4 (Rear Bench)
    // 4 seats across
    { id: 's9', row: 4, col: 0, isDriver: false, isOccupied: false, type: 'single', label: '4-Left' },
    { id: 's10', row: 4, col: 1, isDriver: false, isOccupied: false, type: 'single', label: '4-Mid-L' },
    { id: 's11', row: 4, col: 2, isDriver: false, isOccupied: false, type: 'single', label: '4-Mid-R' },
    { id: 's12', row: 4, col: 3, isDriver: false, isOccupied: false, type: 'single', label: '4-Right' },
  ]
};
