import { useAppStore } from '../useAppStore';

describe('Preferences Zustand Store (useAppStore.ts)', () => {
  beforeEach(() => {
    useAppStore.getState().resetPreferences();
    useAppStore.setState({
      dailyCarbonLog: {
        date: '2000-01-01',
        total: 0,
        transportation: 0,
        food: 0,
        energy: 0,
        waste: 0,
        actionsCount: 0,
      },
    });
  });

  it('should have default preferences after reset', () => {
    const state = useAppStore.getState();
    expect(state.preferences.theme).toBe('dark');
    expect(state.preferences.notifications).toBe(true);
    expect(state.preferences.consentAccepted).toBe(false);
  });

  it('should update partial preferences', () => {
    useAppStore.getState().updatePreferences({
      theme: 'light',
      notifications: false,
    });
    const state = useAppStore.getState();
    expect(state.preferences.theme).toBe('light');
    expect(state.preferences.notifications).toBe(false);
    expect(state.preferences.locationSharing).toBe(true);
  });

  it('logs and undoes carbon activities atomically across categories', () => {
    // Stale date rolls over cleanly on first log
    useAppStore.getState().logCarbonActivity('transportation', 4.5);
    let log = useAppStore.getState().dailyCarbonLog;
    expect(log.total).toBe(4.5);
    expect(log.transportation).toBe(4.5);
    expect(log.actionsCount).toBe(1);

    // Same-day log accumulates
    useAppStore.getState().logCarbonActivity('food', 2.0);
    // Unknown category updates total & count without corrupting known keys
    useAppStore.getState().logCarbonActivity('other', 1.0);
    log = useAppStore.getState().dailyCarbonLog;
    expect(log.total).toBe(7.5);
    expect(log.food).toBe(2.0);
    expect(log.actionsCount).toBe(3);

    // Undo decrements and clamps safely at 0
    useAppStore.getState().undoCarbonActivity('transportation', 10);
    useAppStore.getState().undoCarbonActivity('other', 1.0);
    log = useAppStore.getState().dailyCarbonLog;
    expect(log.transportation).toBe(0);
    expect(log.total).toBe(0);
    expect(log.actionsCount).toBe(1);
  });

  it('no-ops undoCarbonActivity when stored date does not match today', () => {
    const before = useAppStore.getState().dailyCarbonLog;
    useAppStore.getState().undoCarbonActivity('food', 5);
    expect(useAppStore.getState().dailyCarbonLog).toEqual(before);
  });
});
