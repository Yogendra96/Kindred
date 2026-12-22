import { NativeModules } from 'react-native';
import { useGarageStore, type TripLog } from '../store/useGarageStore';
import { useAppStore } from '../store/useAppStore';

export type BluetoothTriggerMode = 'car' | 'bike_intercom' | 'ev';

export interface ActiveBluetoothTripSession {
  deviceName: string;
  vehicleId?: string;
  mode: BluetoothTriggerMode;
  startedAtMs: number;
}

interface NativeBluetoothTripBridge {
  isSupported?: () => Promise<boolean>;
  getPairedAudioDevices?: () => Promise<string[]>;
}

const nativeBridge: NativeBluetoothTripBridge | undefined = NativeModules?.KindredBluetoothTrip;

/**
 * Privacy-first Bluetooth ACL auto-trip trigger service.
 * Avoids 24/7 background GPS polling by starting a session only when a paired
 * car stereo, EV, or helmet intercom connects — and logging on-device on disconnect.
 */
class BluetoothTripTriggerService {
  private enabled = false;
  private activeSession: ActiveBluetoothTripSession | null = null;
  private pairedTriggers: Record<string, { vehicleId?: string; mode: BluetoothTriggerMode }> = {};

  isNativeBridgeAvailable(): boolean {
    return Boolean(nativeBridge?.getPairedAudioDevices);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.activeSession = null;
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  registerTrigger(
    deviceName: string,
    vehicleId?: string,
    mode: BluetoothTriggerMode = 'car',
  ): void {
    const key = deviceName.trim();
    if (!key) return;
    this.pairedTriggers[key] = { vehicleId, mode };
  }

  getActiveSession(): ActiveBluetoothTripSession | null {
    return this.activeSession;
  }

  onDeviceConnected(deviceName: string, nowMs = Date.now()): ActiveBluetoothTripSession | null {
    if (!this.enabled) return null;
    const key = deviceName.trim();
    if (!key) return null;
    if (this.activeSession?.deviceName === key) {
      return this.activeSession;
    }
    const trigger = this.pairedTriggers[key] ?? { mode: 'car' as BluetoothTriggerMode };
    this.activeSession = {
      deviceName: key,
      vehicleId: trigger.vehicleId,
      mode: trigger.mode,
      startedAtMs: nowMs,
    };
    return this.activeSession;
  }

  /**
   * Ends an active Bluetooth trip session and records it offline in useGarageStore.
   * Uses elapsed time + realistic avg speed when no GPS distance override is passed.
   */
  onDeviceDisconnected(
    deviceName: string,
    distanceKmOverride?: number,
    nowMs = Date.now(),
  ): TripLog | null {
    if (!this.activeSession || this.activeSession.deviceName !== deviceName.trim()) {
      return null;
    }
    const session = this.activeSession;
    this.activeSession = null;

    const elapsedMinutes = Math.max(1, Math.round((nowMs - session.startedAtMs) / 60000));
    const avgKmPerMin = session.mode === 'bike_intercom' ? 0.55 : 0.65;
    const distanceKm =
      distanceKmOverride !== undefined
        ? Math.max(0.2, Number(distanceKmOverride.toFixed(1)))
        : Math.max(0.5, Number((elapsedMinutes * avgKmPerMin).toFixed(1)));

    const trip = useGarageStore.getState().logTrip({
      vehicleId: session.vehicleId,
      distanceKm,
      mode: session.mode === 'ev' ? 'ev' : 'drive',
      note: `Auto BT: ${session.deviceName} (${elapsedMinutes} min)`,
    });

    if (trip.co2Kg > 0) {
      try {
        useAppStore.getState().logCarbonActivity('transportation', trip.co2Kg);
      } catch (err) {
        // Atomic rollback across dual stores if daily carbon log update fails
        useGarageStore.getState().deleteTrip(trip.id);
        throw err;
      }
    }
    return trip;
  }

  reset(): void {
    this.enabled = false;
    this.activeSession = null;
    this.pairedTriggers = {};
  }
}

export const bluetoothTripTriggerService = new BluetoothTripTriggerService();
export default bluetoothTripTriggerService;
