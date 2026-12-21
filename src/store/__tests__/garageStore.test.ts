import { useGarageStore, estimateTripImpact, estimateFuelCo2 } from '../useGarageStore';

describe('useGarageStore', () => {
  beforeEach(() => {
    useGarageStore.getState().resetGarage();
    useGarageStore.getState().setCurrency('INR');
  });

  it('adds vehicles and marks eco-maintenance complete', () => {
    const vehicle = useGarageStore.getState().addVehicle({
      name: 'City Hatchback',
      type: 'car',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 15,
      bluetoothName: 'Car Stereo',
    });

    expect(useGarageStore.getState().vehicles).toHaveLength(1);
    expect(useGarageStore.getState().vehicles[0].name).toBe('City Hatchback');

    useGarageStore.getState().markMaintenanceDone(vehicle.id, 'lastPucDate');
    useGarageStore.getState().markMaintenanceDone(vehicle.id, 'lastTyreCheckDate');

    const updated = useGarageStore.getState().vehicles[0];
    expect(updated.lastPucDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(updated.lastTyreCheckDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('calculates trip CO2 and fuel cost accurately and supports delete', () => {
    const vehicle = useGarageStore.getState().addVehicle({
      name: 'Commuter Bike',
      type: 'bike',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 45,
    });

    const estimate = estimateTripImpact(45, vehicle, 'INR');
    expect(estimate.co2Kg).toBe(2.31);
    expect(estimate.estimatedCost).toBe(102);

    const trip = useGarageStore.getState().logTrip({
      vehicleId: vehicle.id,
      distanceKm: 45,
      mode: 'drive',
      note: 'Office commute',
    });

    expect(useGarageStore.getState().trips).toHaveLength(1);
    expect(trip.co2Kg).toBe(2.31);

    const bikeTrip = useGarageStore.getState().logTrip({
      distanceKm: 6,
      mode: 'bike',
    });
    expect(bikeTrip.co2Kg).toBe(0);
    expect(bikeTrip.estimatedCost).toBe(0);

    useGarageStore.getState().deleteTrip(trip.id);
    expect(useGarageStore.getState().trips).toHaveLength(1);
  });

  it('logs fuel fill-ups with CO2 calculations', () => {
    expect(estimateFuelCo2(10, 'diesel')).toBe(26.8);

    const fill = useGarageStore.getState().logFuelFill({
      units: 10,
      totalCost: 1020,
      fuelType: 'petrol',
      odometerKm: 12450,
    });

    expect(fill.co2Kg).toBe(23.1);
    expect(useGarageStore.getState().fuelLogs).toHaveLength(1);

    useGarageStore.getState().deleteFuelFill(fill.id);
    expect(useGarageStore.getState().fuelLogs).toHaveLength(0);
  });
});
