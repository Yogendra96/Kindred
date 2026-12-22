import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import {
  Car,
  GasPump,
  Plus,
  Trash,
  Bluetooth,
  CheckCircle,
  Bicycle,
  Lightning,
  Wrench,
} from 'phosphor-react-native';
import { SpaceBackground } from '../../components/common/SpaceBackground';
import { SubScreenHeader } from '../../components/common/SubScreenHeader';
import { GlassCard } from '../../components/common/GlassCard';
import KindredBottomSheet from '../../components/ui/KindredBottomSheet';
import EmptyState from '../../components/ui/EmptyState';
import { useToast } from '../../contexts/ToastContext';
import HapticFeedbackService from '../../services/HapticFeedbackService';
import bluetoothTripTriggerService from '../../services/BluetoothTripTriggerService';
import { useAppStore } from '../../store/useAppStore';
import {
  useGarageStore,
  VEHICLE_PRESETS,
  estimateTripImpact,
  estimateFuelCo2,
  type TripMode,
  type FuelType,
} from '../../store/useGarageStore';

type GarageTab = 'trips' | 'fuel' | 'vehicles';

const GarageTripsScreen: React.FC = () => {
  const { showToast } = useToast();
  const { logCarbonActivity, undoCarbonActivity } = useAppStore();
  const {
    currency,
    vehicles,
    trips,
    fuelLogs,
    setCurrency,
    addVehicle,
    removeVehicle,
    markMaintenanceDone,
    logTrip,
    deleteTrip,
    logFuelFill,
    deleteFuelFill,
  } = useGarageStore();

  const [activeTab, setActiveTab] = useState<GarageTab>('trips');
  const [tripSheetOpen, setTripSheetOpen] = useState(false);
  const [fuelSheetOpen, setFuelSheetOpen] = useState(false);
  const [btEnabled, setBtEnabled] = useState(bluetoothTripTriggerService.isEnabled());
  const [btActiveDevice, setBtActiveDevice] = useState<string | null>(
    bluetoothTripTriggerService.getActiveSession()?.deviceName ?? null,
  );

  // Trip form state
  const [tripMode, setTripMode] = useState<TripMode>('drive');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | undefined>(vehicles[0]?.id);
  const [tripDistance, setTripDistance] = useState('12');
  const [tripNote, setTripNote] = useState('');

  // Fuel form state
  const [fuelUnits, setFuelUnits] = useState('10');
  const [fuelCost, setFuelCost] = useState(currency === 'INR' ? '1020' : '9.5');
  const [fuelType, setFuelType] = useState<FuelType>('petrol');
  const [fuelOdometer, setFuelOdometer] = useState('');

  const symbol = currency === 'INR' ? '₹' : '$';
  const activeVehicle = vehicles.find(v => v.id === selectedVehicleId) ?? vehicles[0];

  const stats = useMemo(() => {
    const totalKm = trips.reduce((sum, t) => sum + t.distanceKm, 0);
    const totalTripCo2 = trips.reduce((sum, t) => sum + t.co2Kg, 0);
    const totalFuelSpend = fuelLogs.reduce((sum, f) => sum + f.totalCost, 0);
    const totalFuelCo2 = fuelLogs.reduce((sum, f) => sum + f.co2Kg, 0);
    return {
      totalKm: totalKm.toFixed(1),
      totalCo2: (totalTripCo2 + totalFuelCo2).toFixed(1),
      totalFuelSpend: totalFuelSpend.toFixed(0),
    };
  }, [trips, fuelLogs]);

  const parsedDist = Number.parseFloat(tripDistance) || 0;
  const previewTrip = useMemo(() => {
    if (tripMode === 'bike') return { co2Kg: 0, estimatedCost: 0 };
    if (tripMode === 'transit') {
      return {
        co2Kg: Number((parsedDist * 0.04).toFixed(2)),
        estimatedCost: Number((parsedDist * (currency === 'INR' ? 1.5 : 0.05)).toFixed(2)),
      };
    }
    return estimateTripImpact(parsedDist, activeVehicle, currency);
  }, [parsedDist, tripMode, activeVehicle, currency]);

  const parsedUnits = Number.parseFloat(fuelUnits) || 0;
  const previewFuelCo2 = estimateFuelCo2(parsedUnits, fuelType);

  const handleSaveTrip = () => {
    if (parsedDist <= 0) {
      showToast('Enter a valid trip distance in km.', 'warning');
      return;
    }
    HapticFeedbackService.triggerSuccess();
    const created = logTrip({
      vehicleId: activeVehicle?.id,
      distanceKm: parsedDist,
      mode: tripMode,
      note: tripNote,
    });
    if (created.co2Kg > 0) {
      logCarbonActivity('transportation', created.co2Kg);
    }
    setTripSheetOpen(false);
    setTripNote('');
    showToast(`Logged ${created.distanceKm} km · ${created.co2Kg.toFixed(1)} kg CO₂`, 'success', {
      label: 'Undo',
      onPress: () => {
        HapticFeedbackService.triggerSelection();
        deleteTrip(created.id);
        if (created.co2Kg > 0) {
          undoCarbonActivity('transportation', created.co2Kg);
        }
      },
    });
  };

  const handleSaveFuel = () => {
    const costVal = Number.parseFloat(fuelCost) || 0;
    if (parsedUnits <= 0 || costVal <= 0) {
      showToast('Enter valid fuel amount and cost.', 'warning');
      return;
    }
    HapticFeedbackService.triggerSuccess();
    const created = logFuelFill({
      vehicleId: activeVehicle?.id,
      units: parsedUnits,
      totalCost: costVal,
      fuelType: activeVehicle?.fuelType ?? fuelType,
      odometerKm: Number.parseFloat(fuelOdometer) || undefined,
    });
    setFuelSheetOpen(false);
    setFuelOdometer('');
    showToast(
      `Saved ${symbol}${created.totalCost.toFixed(0)} fill-up · ${created.co2Kg.toFixed(1)} kg CO₂`,
      'success',
      {
        label: 'Undo',
        onPress: () => {
          HapticFeedbackService.triggerSelection();
          deleteFuelFill(created.id);
        },
      },
    );
  };

  const handleQuickAddVehicle = (preset: (typeof VEHICLE_PRESETS)[number]) => {
    HapticFeedbackService.triggerSuccess();
    const added = addVehicle(preset);
    setSelectedVehicleId(added.id);
    showToast(`Added ${added.name} (offline-ready)`, 'success');
  };

  return (
    <SpaceBackground earthPosition='top-right' enableComets={false}>
      <SubScreenHeader
        title='Garage & Trips'
        subtitle='100% offline trips, fuel spend & eco-maintenance'
        rightElement={
          <TouchableOpacity
            style={styles.currencyPill}
            accessibilityRole='button'
            accessibilityLabel={`Switch currency, currently ${currency}`}
            onPress={() => {
              HapticFeedbackService.triggerSelection();
              setCurrency(currency === 'INR' ? 'USD' : 'INR');
            }}
          >
            <Text style={styles.currencyPillText}>{currency === 'INR' ? '₹ INR' : '$ USD'}</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* KPI Strip */}
        <GlassCard style={styles.statsCard}>
          <View style={styles.statCol}>
            <Text style={styles.statValue}>{stats.totalKm}</Text>
            <Text style={styles.statLabel}>km logged</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCol}>
            <Text style={[styles.statValue, styles.statValueGreen]}>{stats.totalCo2}</Text>
            <Text style={styles.statLabel}>kg CO₂e</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCol}>
            <Text style={[styles.statValue, styles.statValueAmber]}>
              {symbol}
              {stats.totalFuelSpend}
            </Text>
            <Text style={styles.statLabel}>fuel spend</Text>
          </View>
        </GlassCard>

        {/* Quick Actions */}
        <View style={styles.quickActionRow}>
          <TouchableOpacity
            style={styles.primaryActionBtn}
            accessibilityRole='button'
            accessibilityLabel='Log a trip'
            onPress={() => {
              HapticFeedbackService.triggerSelection();
              setTripSheetOpen(true);
            }}
          >
            <Plus size={17} color='#061014' weight='bold' />
            <Text style={styles.primaryActionText}>Log Trip</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryActionBtn}
            accessibilityRole='button'
            accessibilityLabel='Log a fuel fill-up'
            onPress={() => {
              HapticFeedbackService.triggerSelection();
              setFuelSheetOpen(true);
            }}
          >
            <GasPump size={17} color='#38EF7D' weight='duotone' />
            <Text style={styles.secondaryActionText}>Log Fuel</Text>
          </TouchableOpacity>
        </View>

        {/* Segmented Tabs */}
        <View style={styles.tabRow}>
          {(['trips', 'fuel', 'vehicles'] as GarageTab[]).map(tab => {
            const active = activeTab === tab;
            const label =
              tab === 'trips'
                ? `Trips (${trips.length})`
                : tab === 'fuel'
                  ? `Fuel (${fuelLogs.length})`
                  : `Vehicles (${vehicles.length})`;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabChip, active && styles.tabChipActive]}
                accessibilityRole='tab'
                accessibilityLabel={label}
                accessibilityState={{ selected: active }}
                onPress={() => {
                  HapticFeedbackService.triggerSelection();
                  setActiveTab(tab);
                }}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* TRIPS TAB */}
        {activeTab === 'trips' && (
          <View style={styles.listStack}>
            {trips.length === 0 ? (
              <EmptyState
                emoji='🚗'
                message='No trips logged yet. Tap Log Trip to record a drive, ride, or commute offline.'
              />
            ) : (
              trips.map(trip => (
                <GlassCard key={trip.id} style={styles.entryCard}>
                  <View style={styles.entryTop}>
                    <View style={styles.entryTitleWrap}>
                      {trip.mode === 'bike' ? (
                        <Bicycle size={20} color='#38EF7D' weight='duotone' />
                      ) : trip.mode === 'ev' ? (
                        <Lightning size={20} color='#00B4DB' weight='duotone' />
                      ) : (
                        <Car size={20} color='#F2C94C' weight='duotone' />
                      )}
                      <View>
                        <Text style={styles.entryTitle}>{trip.vehicleName}</Text>
                        <Text style={styles.entryMeta}>
                          {trip.date}
                          {trip.note ? ` · ${trip.note}` : ''}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      accessibilityRole='button'
                      accessibilityLabel={`Delete trip on ${trip.date}`}
                      onPress={() => {
                        HapticFeedbackService.triggerSelection();
                        const removed = deleteTrip(trip.id);
                        const todayKey = new Date().toISOString().slice(0, 10);
                        if (removed && removed.date === todayKey && removed.co2Kg > 0) {
                          undoCarbonActivity('transportation', removed.co2Kg);
                        }
                        showToast('Trip removed from offline log', 'info');
                      }}
                    >
                      <Trash size={17} color='rgba(255,255,255,0.45)' />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.entryMetrics}>
                    <Text style={styles.metricPill}>{trip.distanceKm} km</Text>
                    <Text style={[styles.metricPill, styles.metricGreen]}>
                      {trip.co2Kg === 0 ? '0 kg CO₂ 🎉' : `${trip.co2Kg} kg CO₂`}
                    </Text>
                    <Text style={styles.metricPill}>
                      ~{trip.currency === 'INR' ? '₹' : '$'}
                      {trip.estimatedCost.toFixed(0)}
                    </Text>
                  </View>
                </GlassCard>
              ))
            )}
          </View>
        )}

        {/* FUEL TAB */}
        {activeTab === 'fuel' && (
          <View style={styles.listStack}>
            {fuelLogs.length === 0 ? (
              <EmptyState
                emoji='⛽'
                message='No fuel fill-ups logged yet. Track spend to unlock real mileage & emissions.'
              />
            ) : (
              fuelLogs.map(fill => (
                <GlassCard key={fill.id} style={styles.entryCard}>
                  <View style={styles.entryTop}>
                    <View style={styles.entryTitleWrap}>
                      <GasPump size={20} color='#F2C94C' weight='duotone' />
                      <View>
                        <Text style={styles.entryTitle}>{fill.vehicleName}</Text>
                        <Text style={styles.entryMeta}>
                          {fill.date} · {fill.fuelType.toUpperCase()}
                          {fill.odometerKm ? ` · ${fill.odometerKm} km odo` : ''}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      accessibilityRole='button'
                      accessibilityLabel={`Delete fuel fill on ${fill.date}`}
                      onPress={() => {
                        HapticFeedbackService.triggerSelection();
                        deleteFuelFill(fill.id);
                      }}
                    >
                      <Trash size={17} color='rgba(255,255,255,0.45)' />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.entryMetrics}>
                    <Text style={styles.metricPill}>
                      {fill.units} {fill.fuelType === 'electric' ? 'kWh' : 'L'}
                    </Text>
                    <Text style={[styles.metricPill, styles.metricAmber]}>
                      {fill.currency === 'INR' ? '₹' : '$'}
                      {fill.totalCost.toFixed(0)}
                    </Text>
                    <Text style={[styles.metricPill, styles.metricGreen]}>{fill.co2Kg} kg CO₂</Text>
                  </View>
                </GlassCard>
              ))
            )}
          </View>
        )}

        {/* VEHICLES & ECO-MAINTENANCE TAB */}
        {activeTab === 'vehicles' && (
          <View style={styles.listStack}>
            <GlassCard style={styles.btBanner}>
              <Bluetooth size={18} color='#00B4DB' weight='duotone' />
              <View style={styles.btContent}>
                <Text style={styles.btBannerText}>
                  Bluetooth Auto-Trip Trigger (zero 24/7 GPS drain): starts on car stereo / helmet
                  intercom connect and logs offline on disconnect.
                </Text>
                <View style={styles.btActions}>
                  <TouchableOpacity
                    style={[styles.maintChip, btEnabled && styles.maintChipDone]}
                    accessibilityRole='switch'
                    accessibilityState={{ checked: btEnabled }}
                    onPress={() => {
                      const next = !btEnabled;
                      bluetoothTripTriggerService.setEnabled(next);
                      setBtEnabled(next);
                      if (!next) setBtActiveDevice(null);
                      HapticFeedbackService.triggerSelection();
                    }}
                  >
                    <Text style={[styles.maintChipText, btEnabled && styles.maintTextDone]}>
                      {btEnabled ? 'Auto-Trip: ON' : 'Enable Auto-Trip'}
                    </Text>
                  </TouchableOpacity>
                  {btEnabled && (
                    <TouchableOpacity
                      style={styles.maintChip}
                      accessibilityRole='button'
                      onPress={() => {
                        const deviceName = activeVehicle?.bluetoothName || 'Car Audio BT';
                        if (!btActiveDevice) {
                          bluetoothTripTriggerService.registerTrigger(
                            deviceName,
                            activeVehicle?.id,
                            activeVehicle?.type === 'ev'
                              ? 'ev'
                              : activeVehicle?.type === 'bike'
                                ? 'bike_intercom'
                                : 'car',
                          );
                          bluetoothTripTriggerService.onDeviceConnected(deviceName);
                          setBtActiveDevice(deviceName);
                          showToast(`Listening: ${deviceName} connected`, 'info');
                        } else {
                          const logged = bluetoothTripTriggerService.onDeviceDisconnected(
                            btActiveDevice,
                            8.4,
                          );
                          setBtActiveDevice(null);
                          if (logged) {
                            showToast(
                              `Auto-logged ${logged.distanceKm} km · ${logged.co2Kg} kg CO₂`,
                              'success',
                            );
                          }
                        }
                      }}
                    >
                      <Text style={styles.maintChipText}>
                        {btActiveDevice ? 'End BT Trip' : 'Simulate BT Trip'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </GlassCard>

            <Text style={styles.subHeading}>Quick-Add Vehicle Preset</Text>
            <View style={styles.presetGrid}>
              {VEHICLE_PRESETS.map(preset => (
                <TouchableOpacity
                  key={preset.name}
                  style={styles.presetBtn}
                  accessibilityRole='button'
                  accessibilityLabel={`Add ${preset.name}`}
                  onPress={() => handleQuickAddVehicle(preset)}
                >
                  <Plus size={14} color='#38EF7D' weight='bold' />
                  <Text style={styles.presetBtnText}>{preset.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {vehicles.map(vehicle => (
              <GlassCard key={vehicle.id} style={styles.entryCard}>
                <View style={styles.entryTop}>
                  <View style={styles.entryTitleWrap}>
                    <Car size={20} color='#38EF7D' weight='duotone' />
                    <View>
                      <Text style={styles.entryTitle}>{vehicle.name}</Text>
                      <Text style={styles.entryMeta}>
                        {vehicle.fuelType.toUpperCase()} · {vehicle.efficiencyKmPerUnit}{' '}
                        {vehicle.fuelType === 'electric' ? 'km/kWh' : 'km/L'}
                        {vehicle.bluetoothName ? ` · BT: ${vehicle.bluetoothName}` : ''}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    accessibilityRole='button'
                    accessibilityLabel={`Remove ${vehicle.name}`}
                    onPress={() => {
                      HapticFeedbackService.triggerSelection();
                      removeVehicle(vehicle.id);
                    }}
                  >
                    <Trash size={17} color='rgba(255,255,255,0.45)' />
                  </TouchableOpacity>
                </View>

                <View style={styles.maintHeader}>
                  <Wrench size={14} color='rgba(255,255,255,0.65)' />
                  <Text style={styles.maintHeading}>
                    Eco-Maintenance (proper upkeep cuts fuel waste ~5–10%)
                  </Text>
                </View>
                <View style={styles.maintRow}>
                  {[
                    { key: 'lastPucDate' as const, label: 'PUC / Emissions' },
                    { key: 'lastTyreCheckDate' as const, label: 'Tyre Pressure' },
                    { key: 'lastServiceDate' as const, label: 'Air Filter / Service' },
                  ].map(item => {
                    const doneDate = vehicle[item.key];
                    return (
                      <TouchableOpacity
                        key={item.key}
                        style={[styles.maintChip, Boolean(doneDate) && styles.maintChipDone]}
                        accessibilityRole='button'
                        accessibilityLabel={`Mark ${item.label} done for ${vehicle.name}`}
                        onPress={() => {
                          HapticFeedbackService.triggerSuccess();
                          markMaintenanceDone(vehicle.id, item.key);
                          showToast(`${item.label} marked complete!`, 'success');
                        }}
                      >
                        <CheckCircle
                          size={13}
                          color={doneDate ? '#38EF7D' : 'rgba(255,255,255,0.5)'}
                          weight={doneDate ? 'fill' : 'regular'}
                        />
                        <Text
                          style={[styles.maintChipText, Boolean(doneDate) && styles.maintTextDone]}
                        >
                          {doneDate ? `${item.label} ✓` : item.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </GlassCard>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Log Trip Sheet */}
      <KindredBottomSheet
        visible={tripSheetOpen}
        onClose={() => setTripSheetOpen(false)}
        snapPoints={['62%']}
      >
        <Text style={styles.sheetTitle}>Log Offline Trip</Text>
        <Text style={styles.sheetLabel}>Mode</Text>
        <View style={styles.modeRow}>
          {(
            [
              { id: 'drive', label: 'Drive' },
              { id: 'ev', label: 'EV' },
              { id: 'transit', label: 'Transit' },
              { id: 'bike', label: 'Bike' },
            ] as Array<{ id: TripMode; label: string }>
          ).map(m => (
            <TouchableOpacity
              key={m.id}
              style={[styles.tabChip, tripMode === m.id && styles.tabChipActive]}
              accessibilityRole='radio'
              accessibilityState={{ selected: tripMode === m.id }}
              onPress={() => setTripMode(m.id)}
            >
              <Text style={[styles.tabText, tripMode === m.id && styles.tabTextActive]}>
                {m.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sheetLabel}>Distance (km)</Text>
        <TextInput
          style={styles.input}
          value={tripDistance}
          onChangeText={setTripDistance}
          keyboardType='decimal-pad'
          placeholder='12'
          placeholderTextColor='rgba(255,255,255,0.4)'
        />

        <Text style={styles.sheetLabel}>Note (optional)</Text>
        <TextInput
          style={styles.input}
          value={tripNote}
          onChangeText={setTripNote}
          placeholder='Office commute, grocery run...'
          placeholderTextColor='rgba(255,255,255,0.4)'
        />

        <View style={styles.previewBox}>
          <Text style={styles.previewText}>
            Estimated: {previewTrip.co2Kg} kg CO₂ · ~{symbol}
            {previewTrip.estimatedCost.toFixed(0)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.sheetPrimaryBtn}
          accessibilityRole='button'
          accessibilityLabel='Save trip'
          onPress={handleSaveTrip}
        >
          <Text style={styles.sheetPrimaryBtnText}>Save Trip Offline</Text>
        </TouchableOpacity>
      </KindredBottomSheet>

      {/* Log Fuel Sheet */}
      <KindredBottomSheet
        visible={fuelSheetOpen}
        onClose={() => setFuelSheetOpen(false)}
        snapPoints={['64%']}
      >
        <Text style={styles.sheetTitle}>Log Fuel / Charging Spend</Text>
        <Text style={styles.sheetLabel}>Fuel Type</Text>
        <View style={styles.modeRow}>
          {(['petrol', 'diesel', 'cng', 'electric'] as FuelType[]).map(ft => (
            <TouchableOpacity
              key={ft}
              style={[styles.tabChip, fuelType === ft && styles.tabChipActive]}
              accessibilityRole='radio'
              accessibilityState={{ selected: fuelType === ft }}
              onPress={() => setFuelType(ft)}
            >
              <Text style={[styles.tabText, fuelType === ft && styles.tabTextActive]}>
                {ft.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sheetLabel}>
          Quantity ({fuelType === 'electric' ? 'kWh' : 'liters / kg'})
        </Text>
        <TextInput
          style={styles.input}
          value={fuelUnits}
          onChangeText={setFuelUnits}
          keyboardType='decimal-pad'
          placeholder='10'
          placeholderTextColor='rgba(255,255,255,0.4)'
        />

        <Text style={styles.sheetLabel}>Total Cost ({symbol})</Text>
        <TextInput
          style={styles.input}
          value={fuelCost}
          onChangeText={setFuelCost}
          keyboardType='decimal-pad'
          placeholder='1020'
          placeholderTextColor='rgba(255,255,255,0.4)'
        />

        <Text style={styles.sheetLabel}>Odometer km (optional)</Text>
        <TextInput
          style={styles.input}
          value={fuelOdometer}
          onChangeText={setFuelOdometer}
          keyboardType='decimal-pad'
          placeholder='12450'
          placeholderTextColor='rgba(255,255,255,0.4)'
        />

        <View style={styles.previewBox}>
          <Text style={styles.previewText}>Estimated emissions: {previewFuelCo2} kg CO₂e</Text>
        </View>

        <TouchableOpacity
          style={styles.sheetPrimaryBtn}
          accessibilityRole='button'
          accessibilityLabel='Save fuel fill-up'
          onPress={handleSaveFuel}
        >
          <Text style={styles.sheetPrimaryBtnText}>Save Fill-Up Offline</Text>
        </TouchableOpacity>
      </KindredBottomSheet>
    </SpaceBackground>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 48,
    gap: 14,
  },
  currencyPill: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(56,239,125,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56,239,125,0.38)',
  },
  currencyPillText: {
    color: '#38EF7D',
    fontSize: 12,
    fontWeight: '800',
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  statCol: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  statValueGreen: {
    color: '#38EF7D',
  },
  statValueAmber: {
    color: '#F2C94C',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.58)',
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  quickActionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: '#38EF7D',
    paddingVertical: 13,
    borderRadius: 14,
  },
  primaryActionText: {
    color: '#061014',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: 'rgba(56,239,125,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(56,239,125,0.38)',
    paddingVertical: 13,
    borderRadius: 14,
  },
  secondaryActionText: {
    color: '#38EF7D',
    fontSize: 14,
    fontWeight: '800',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  tabChip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  tabChipActive: {
    borderColor: 'rgba(56,239,125,0.58)',
    backgroundColor: 'rgba(56,239,125,0.16)',
  },
  tabText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12.5,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#38EF7D',
  },
  listStack: {
    gap: 12,
  },
  entryCard: {
    padding: 16,
    gap: 12,
  },
  entryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  entryTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  entryTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  entryMeta: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    marginTop: 2,
  },
  entryMetrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  metricPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.07)',
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  metricGreen: {
    backgroundColor: 'rgba(56,239,125,0.14)',
    color: '#38EF7D',
  },
  metricAmber: {
    backgroundColor: 'rgba(242,201,76,0.14)',
    color: '#F2C94C',
  },
  btBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    borderColor: 'rgba(0,180,219,0.28)',
  },
  btContent: {
    flex: 1,
    gap: 10,
  },
  btActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  btBannerText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12.5,
    lineHeight: 18,
  },
  subHeading: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  presetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  presetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(56,239,125,0.28)',
  },
  presetBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  maintHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  maintHeading: {
    color: 'rgba(255,255,255,0.62)',
    fontSize: 11.5,
    flex: 1,
  },
  maintRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  maintChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  maintChipDone: {
    borderColor: 'rgba(56,239,125,0.45)',
    backgroundColor: 'rgba(56,239,125,0.12)',
  },
  maintChipText: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 11.5,
    fontWeight: '700',
  },
  maintTextDone: {
    color: '#38EF7D',
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  sheetLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.62)',
    marginTop: 10,
    marginBottom: 6,
  },
  modeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  input: {
    backgroundColor: 'rgba(8,12,16,0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    color: '#FFFFFF',
    fontSize: 15,
  },
  previewBox: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(56,239,125,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(56,239,125,0.28)',
  },
  previewText: {
    color: '#38EF7D',
    fontSize: 13.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  sheetPrimaryBtn: {
    marginTop: 14,
    backgroundColor: '#38EF7D',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  sheetPrimaryBtnText: {
    color: '#061014',
    fontSize: 15,
    fontWeight: '800',
  },
});

export default GarageTripsScreen;
