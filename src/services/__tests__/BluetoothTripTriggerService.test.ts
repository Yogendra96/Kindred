import bluetoothTripTriggerService from '../BluetoothTripTriggerService';
import { useGarageStore } from '../../store/useGarageStore';
import { useAppStore } from '../../store/useAppStore';

describe('BluetoothTripTriggerService', () => {
  beforeEach(() => {
    bluetoothTripTriggerService.reset();
    useGarageStore.getState().resetGarage();
    jest.restoreAllMocks();
  });

  it('reports native bridge availability and ignores disabled/blank events', () => {
    expect(bluetoothTripTriggerService.isNativeBridgeAvailable()).toBe(false);
    expect(bluetoothTripTriggerService.isEnabled()).toBe(false);
    expect(bluetoothTripTriggerService.onDeviceConnected('Car Audio BT')).toBeNull();

    bluetoothTripTriggerService.setEnabled(true);
    expect(bluetoothTripTriggerService.isEnabled()).toBe(true);
    bluetoothTripTriggerService.registerTrigger('   ');
    expect(bluetoothTripTriggerService.onDeviceConnected('   ')).toBeNull();
    expect(bluetoothTripTriggerService.onDeviceDisconnected('Unknown BT')).toBeNull();
  });

  it('starts a session on BT connect, handles duplicates, and logs trip on disconnect', () => {
    const vehicle = useGarageStore.getState().addVehicle({
      name: 'Hatchback',
      type: 'car',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 16,
      bluetoothName: 'Car Audio BT',
    });

    bluetoothTripTriggerService.setEnabled(true);
    bluetoothTripTriggerService.registerTrigger('Car Audio BT', vehicle.id);

    const start = 1_700_000_000_000;
    const session = bluetoothTripTriggerService.onDeviceConnected('Car Audio BT', start);
    expect(session?.deviceName).toBe('Car Audio BT');

    // Duplicate connect does not reset start time
    expect(
      bluetoothTripTriggerService.onDeviceConnected('Car Audio BT', start + 5000)?.startedAtMs,
    ).toBe(start);

    const end = start + 20 * 60 * 1000; // 20 min later
    const trip = bluetoothTripTriggerService.onDeviceDisconnected('Car Audio BT', undefined, end);
    expect(trip).not.toBeNull();
    expect(trip?.distanceKm).toBe(13);
    expect(trip?.note).toContain('Auto BT: Car Audio BT');
    expect(bluetoothTripTriggerService.getActiveSession()).toBeNull();
    expect(useGarageStore.getState().trips).toHaveLength(1);
  });

  it('supports bike_intercom, ev override, disabling active session, and unregistered triggers', () => {
    bluetoothTripTriggerService.setEnabled(true);

    // Unregistered trigger defaults to car mode
    bluetoothTripTriggerService.onDeviceConnected('Rental BT', 1000);
    const rentalTrip = bluetoothTripTriggerService.onDeviceDisconnected('Rental BT', 5.2, 2000);
    expect(rentalTrip?.distanceKm).toBe(5.2);

    // Bike intercom speed heuristic
    bluetoothTripTriggerService.registerTrigger('Sena Helmet', undefined, 'bike_intercom');
    bluetoothTripTriggerService.onDeviceConnected('Sena Helmet', 0);
    const bikeTrip = bluetoothTripTriggerService.onDeviceDisconnected(
      'Sena Helmet',
      undefined,
      10 * 60 * 1000,
    );
    expect(bikeTrip?.distanceKm).toBe(5.5);

    // EV mode
    bluetoothTripTriggerService.registerTrigger('EV BT', undefined, 'ev');
    bluetoothTripTriggerService.onDeviceConnected('EV BT', 0);
    const evTrip = bluetoothTripTriggerService.onDeviceDisconnected('EV BT', 3.4, 5 * 60 * 1000);
    expect(evTrip?.mode).toBe('ev');

    // Disabling clears active session
    bluetoothTripTriggerService.onDeviceConnected('EV BT', 0);
    bluetoothTripTriggerService.setEnabled(false);
    expect(bluetoothTripTriggerService.getActiveSession()).toBeNull();
  });

  it('rolls back garage trip atomically if useAppStore sync throws', () => {
    const spy = jest.spyOn(useAppStore.getState(), 'logCarbonActivity').mockImplementation(() => {
      throw new Error('store write failed');
    });

    bluetoothTripTriggerService.setEnabled(true);
    bluetoothTripTriggerService.onDeviceConnected('Fail BT', 0);
    expect(() => bluetoothTripTriggerService.onDeviceDisconnected('Fail BT', 10, 60_000)).toThrow(
      'store write failed',
    );

    expect(useGarageStore.getState().trips).toHaveLength(0);
    spy.mockRestore();
  });
});
