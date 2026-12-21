import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { kindredMmkvStorage } from '../storage/mmkvStorage';

export type VehicleType = 'car' | 'bike' | 'ev' | 'hybrid';
export type FuelType = 'petrol' | 'diesel' | 'cng' | 'electric';
export type TripMode = 'drive' | 'bike' | 'ev' | 'transit';
export type GarageCurrency = 'INR' | 'USD';

export interface VehicleProfile {
  id: string;
  name: string;
  type: VehicleType;
  fuelType: FuelType;
  /** km per liter (petrol/diesel/cng) or km per kWh (electric) */
  efficiencyKmPerUnit: number;
  /** Optional Bluetooth stereo / helmet intercom name for Phase 2 auto-trip trigger */
  bluetoothName?: string;
  lastPucDate?: string;
  lastTyreCheckDate?: string;
  lastServiceDate?: string;
}

export interface TripLog {
  id: string;
  vehicleId?: string;
  vehicleName: string;
  distanceKm: number;
  mode: TripMode;
  co2Kg: number;
  estimatedCost: number;
  currency: GarageCurrency;
  date: string;
  note?: string;
}

export interface FuelLog {
  id: string;
  vehicleId?: string;
  vehicleName: string;
  units: number;
  fuelType: FuelType;
  totalCost: number;
  currency: GarageCurrency;
  odometerKm?: number;
  co2Kg: number;
  date: string;
}

/** Well-to-wheel / tailpipe average emission factors (kg CO2e per liter/kg/kWh) */
export const CO2_PER_UNIT: Record<FuelType, number> = {
  petrol: 2.31,
  diesel: 2.68,
  cng: 2.05,
  electric: 0.45,
};

export const DEFAULT_FUEL_PRICE: Record<GarageCurrency, Record<FuelType, number>> = {
  INR: {
    petrol: 102,
    diesel: 90,
    cng: 76,
    electric: 8,
  },
  USD: {
    petrol: 0.95,
    diesel: 1.05,
    cng: 0.72,
    electric: 0.16,
  },
};

export const VEHICLE_PRESETS: Array<Omit<VehicleProfile, 'id'>> = [
  {
    name: 'Hatchback (Petrol)',
    type: 'car',
    fuelType: 'petrol',
    efficiencyKmPerUnit: 16,
    bluetoothName: 'Car Audio BT',
  },
  {
    name: 'Commuter Bike',
    type: 'bike',
    fuelType: 'petrol',
    efficiencyKmPerUnit: 45,
    bluetoothName: 'Helmet Intercom BT',
  },
  {
    name: 'Electric Car',
    type: 'ev',
    fuelType: 'electric',
    efficiencyKmPerUnit: 6.5,
    bluetoothName: 'EV Stereo BT',
  },
  {
    name: 'Hybrid SUV',
    type: 'hybrid',
    fuelType: 'petrol',
    efficiencyKmPerUnit: 22,
    bluetoothName: 'Hybrid BT',
  },
];

export function estimateTripImpact(
  distanceKm: number,
  vehicle?: Pick<VehicleProfile, 'fuelType' | 'efficiencyKmPerUnit'>,
  currency: GarageCurrency = 'INR',
): { co2Kg: number; estimatedCost: number } {
  const safeDist = Math.max(0, distanceKm);
  if (!vehicle || vehicle.efficiencyKmPerUnit <= 0) {
    // Fallback average passenger car (~0.19 kg CO2 / km)
    const co2Kg = Number((safeDist * 0.19).toFixed(2));
    const estCost = Number((safeDist * (currency === 'INR' ? 6.5 : 0.08)).toFixed(2));
    return { co2Kg, estimatedCost: estCost };
  }
  const unitsUsed = safeDist / vehicle.efficiencyKmPerUnit;
  const co2Kg = Number((unitsUsed * CO2_PER_UNIT[vehicle.fuelType]).toFixed(2));
  const unitPrice = DEFAULT_FUEL_PRICE[currency][vehicle.fuelType];
  const estimatedCost = Number((unitsUsed * unitPrice).toFixed(2));
  return { co2Kg, estimatedCost };
}

export function estimateFuelCo2(units: number, fuelType: FuelType): number {
  return Number((Math.max(0, units) * CO2_PER_UNIT[fuelType]).toFixed(2));
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface GarageState {
  currency: GarageCurrency;
  vehicles: VehicleProfile[];
  trips: TripLog[];
  fuelLogs: FuelLog[];
  setCurrency: (currency: GarageCurrency) => void;
  addVehicle: (vehicle: Omit<VehicleProfile, 'id'>) => VehicleProfile;
  removeVehicle: (id: string) => void;
  markMaintenanceDone: (
    vehicleId: string,
    field: 'lastPucDate' | 'lastTyreCheckDate' | 'lastServiceDate',
  ) => void;
  logTrip: (input: {
    vehicleId?: string;
    distanceKm: number;
    mode: TripMode;
    note?: string;
  }) => TripLog;
  deleteTrip: (id: string) => TripLog | undefined;
  logFuelFill: (input: {
    vehicleId?: string;
    units: number;
    totalCost: number;
    fuelType?: FuelType;
    odometerKm?: number;
  }) => FuelLog;
  deleteFuelFill: (id: string) => FuelLog | undefined;
  resetGarage: () => void;
}

export const useGarageStore = create<GarageState>()(
  persist(
    (set, get) => ({
      currency: 'INR',
      vehicles: [],
      trips: [],
      fuelLogs: [],

      setCurrency: currency => set({ currency }),

      addVehicle: vehicleInput => {
        const vehicle: VehicleProfile = {
          ...vehicleInput,
          id: makeId('veh'),
        };
        set(state => ({
          vehicles: [vehicle, ...state.vehicles],
        }));
        return vehicle;
      },

      removeVehicle: id =>
        set(state => ({
          vehicles: state.vehicles.filter(v => v.id !== id),
        })),

      markMaintenanceDone: (vehicleId, field) => {
        const today = new Date().toISOString().slice(0, 10);
        set(state => ({
          vehicles: state.vehicles.map(v => (v.id === vehicleId ? { ...v, [field]: today } : v)),
        }));
      },

      logTrip: ({ vehicleId, distanceKm, mode, note }) => {
        const { vehicles, currency } = get();
        const vehicle = vehicles.find(v => v.id === vehicleId);
        const { co2Kg, estimatedCost } =
          mode === 'bike'
            ? { co2Kg: 0, estimatedCost: 0 }
            : mode === 'transit'
              ? {
                  co2Kg: Number((Math.max(0, distanceKm) * 0.04).toFixed(2)),
                  estimatedCost: Number(
                    (Math.max(0, distanceKm) * (currency === 'INR' ? 1.5 : 0.05)).toFixed(2),
                  ),
                }
              : estimateTripImpact(distanceKm, vehicle, currency);

        const trip: TripLog = {
          id: makeId('trip'),
          vehicleId: vehicle?.id,
          vehicleName:
            mode === 'bike'
              ? 'Bicycle / Walk'
              : mode === 'transit'
                ? 'Public Transit'
                : vehicle?.name || 'Personal Vehicle',
          distanceKm: Number(Math.max(0, distanceKm).toFixed(1)),
          mode,
          co2Kg,
          estimatedCost,
          currency,
          date: new Date().toISOString().slice(0, 10),
          note: note?.trim() || undefined,
        };

        set(state => ({ trips: [trip, ...state.trips] }));
        return trip;
      },

      deleteTrip: id => {
        const target = get().trips.find(t => t.id === id);
        if (target) {
          set(state => ({ trips: state.trips.filter(t => t.id !== id) }));
        }
        return target;
      },

      logFuelFill: ({ vehicleId, units, totalCost, fuelType, odometerKm }) => {
        const { vehicles, currency } = get();
        const vehicle = vehicles.find(v => v.id === vehicleId);
        const resolvedFuel = fuelType ?? vehicle?.fuelType ?? 'petrol';
        const safeUnits = Number(Math.max(0, units).toFixed(2));
        const fuelLog: FuelLog = {
          id: makeId('fuel'),
          vehicleId: vehicle?.id,
          vehicleName: vehicle?.name || 'Personal Vehicle',
          units: safeUnits,
          fuelType: resolvedFuel,
          totalCost: Number(Math.max(0, totalCost).toFixed(2)),
          currency,
          odometerKm,
          co2Kg: estimateFuelCo2(safeUnits, resolvedFuel),
          date: new Date().toISOString().slice(0, 10),
        };
        set(state => ({ fuelLogs: [fuelLog, ...state.fuelLogs] }));
        return fuelLog;
      },

      deleteFuelFill: id => {
        const target = get().fuelLogs.find(f => f.id === id);
        if (target) {
          set(state => ({ fuelLogs: state.fuelLogs.filter(f => f.id !== id) }));
        }
        return target;
      },

      resetGarage: () =>
        set({
          vehicles: [],
          trips: [],
          fuelLogs: [],
        }),
    }),
    {
      name: 'kindred-garage-storage',
      storage: createJSONStorage(() => kindredMmkvStorage),
    },
  ),
);
