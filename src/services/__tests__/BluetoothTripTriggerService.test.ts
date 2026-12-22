import bluetoothTripTriggerService from '../BluetoothTripTriggerService';
import { useGarageStore } from '../../store/useGarageStore';

describe('BluetoothTripTriggerService', () => {
  beforeEach(() => {
    bluetoothTripTriggerService.reset();
    useGarageStore.getState().resetGarage();
  });

  it('ignores connect events when disabled (opt-in)', () => {
    expect(bluetoothTripTriggerService.onDeviceConnected('Car Audio BT')).toBeNull();
  });

  it('starts a session on BT connect and logs trip on disconnect', () => {
    const vehicle = useGarageStore.getState().addVehicle({
      name: 'Hatchback',
      type: 'car',
      fuelType: 'petrol',
      efficiencyKmPerUnit: 16,
      bluetoothName: 'Car Audio BT',
    });

    bluetoothTripTriggerService.setEnabled(true);
    bluetoothTripTriggerService.registerTrigger('Car Audio BT', vehicle.id, 'car');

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
});
