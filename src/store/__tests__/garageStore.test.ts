import { useGarageStore, estimateTripImpact, estimateFuelCo2 } from '../useGarageStore';

describe('useGarageStore', () => {
  beforeEach(() => {
    useGarageStore.getState().resetGarage();
    useGarageStore.getState().setCurrency('INR');
  });

  it('adds vehicles, removes vehicles, and marks eco-maintenance complete', () => {
    const v1 = useGarageStore.getState().addVehicle({
      name: 'City Hatchback',
      type: 'car',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 15,
      bluetoothName: 'Car Stereo',
    });
    const v2 = useGarageStore.getState().addVehicle({
      name: 'Second Bike',
      type: 'bike',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 45,
    });

    expect(useGarageStore.getState().vehicles).toHaveLength(2);

    useGarageStore.getState().markMaintenanceDone(v1.id, 'lastPucDate');
    useGarageStore.getState().markMaintenanceDone(v1.id, 'lastTyreCheckDate');
    useGarageStore.getState().markMaintenanceDone(v1.id, 'lastServiceDate');

    const updated = useGarageStore.getState().vehicles.find(v => v.id === v1.id)!;
    expect(updated.lastPucDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(updated.lastTyreCheckDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(updated.lastServiceDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    // Untouched vehicle remains unmarked
    const untouched = useGarageStore.getState().vehicles.find(v => v.id === v2.id)!;
    expect(untouched.lastPucDate).toBeUndefined();

    useGarageStore.getState().removeVehicle(v2.id);
    expect(useGarageStore.getState().vehicles).toHaveLength(1);
  });

  it('calculates trip CO2 and cost across modes, currencies, and fallback vehicle', () => {
    // Fallback without vehicle in both INR and USD
    expect(estimateTripImpact(10, undefined, 'INR')).toEqual({ co2Kg: 1.9, estimatedCost: 65 });
    expect(estimateTripImpact(10, undefined, 'USD')).toEqual({ co2Kg: 1.9, estimatedCost: 0.8 });

    // Default currency parameter
    expect(estimateTripImpact(10)).toEqual({ co2Kg: 1.9, estimatedCost: 65 });

    const vehicle = useGarageStore.getState().addVehicle({
      name: 'Commuter Bike',
      type: 'bike',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 45,
    });

    const estimate = estimateTripImpact(45, vehicle, 'INR');
    expect(estimate.co2Kg).toBe(2.31);
    expect(estimate.estimatedCost).toBe(102);

    const driveTrip = useGarageStore.getState().logTrip({
      vehicleId: vehicle.id,
      distanceKm: 45,
      mode: 'drive',
      note: '  Office commute  ',
    });
    expect(driveTrip.note).toBe('Office commute');

    const bikeTrip = useGarageStore.getState().logTrip({ distanceKm: 6, mode: 'bike' });
    expect(bikeTrip.co2Kg).toBe(0);
    expect(bikeTrip.vehicleName).toBe('Bicycle / Walk');

    const transitInr = useGarageStore.getState().logTrip({ distanceKm: 10, mode: 'transit' });
    expect(transitInr.co2Kg).toBe(0.4);
    expect(transitInr.estimatedCost).toBe(15);
    expect(transitInr.vehicleName).toBe('Public Transit');

    useGarageStore.getState().setCurrency('USD');
    const transitUsd = useGarageStore.getState().logTrip({ distanceKm: 10, mode: 'transit' });
    expect(transitUsd.estimatedCost).toBe(0.5);

    const noVehicleTrip = useGarageStore.getState().logTrip({ distanceKm: 10, mode: 'drive' });
    expect(noVehicleTrip.vehicleName).toBe('Personal Vehicle');

    // Deleting existing vs non-existing trip
    expect(useGarageStore.getState().deleteTrip(driveTrip.id)?.id).toBe(driveTrip.id);
    expect(useGarageStore.getState().deleteTrip('missing-trip')).toBeUndefined();
  });

  it('logs and deletes fuel fill-ups with vehicle and default fuel type', () => {
    expect(estimateFuelCo2(10, 'diesel')).toBe(26.8);

    const ev = useGarageStore.getState().addVehicle({
      name: 'EV Hatch',
      type: 'ev',
      fuelType: 'electric',
      efficiencyKmPerUnit: 6.5,
    });

    const evFill = useGarageStore.getState().logFuelFill({
      vehicleId: ev.id,
      units: 20,
      totalCost: 160,
    });
    expect(evFill.fuelType).toBe('electric');
    expect(evFill.co2Kg).toBe(9);

    const petrolFill = useGarageStore.getState().logFuelFill({
      units: 10,
      totalCost: 1020,
      odometerKm: 12450,
    });
    expect(petrolFill.fuelType).toBe('petrol');
    expect(petrolFill.co2Kg).toBe(23.1);

    expect(useGarageStore.getState().deleteFuelFill(petrolFill.id)?.id).toBe(petrolFill.id);
    expect(useGarageStore.getState().deleteFuelFill('missing-fill')).toBeUndefined();
  });
});
