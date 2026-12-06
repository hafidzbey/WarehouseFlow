import type {
  ActivityColumn,
  AuthUser,
  FleetAlert,
  RobotUnit,
  ZoneMetrics,
} from '../types/fleet';

/**
 * Frontend-only visitor demo. These credentials are invented for the demo
 * login shown in the UI; they are not a real backend account and grant no
 * server access. Sample values below are illustrative demo data, not live
 * warehouse telemetry.
 */
export const DEMO_EMAIL = 'demo@warehouseflow.local';
export const DEMO_PASSWORD = 'demo1234';

export const DEMO_USER: AuthUser = {
  id: 0,
  email: DEMO_EMAIL,
  fullName: 'Demo Visitor',
  jobTitle: 'Demo Viewer',
  role: 'viewer',
};

export function isDemoCredentials(email: string, password: string): boolean {
  return email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
}

export interface DemoDashboard {
  metrics: ZoneMetrics;
  robots: RobotUnit[];
  activityColumns: ActivityColumn[];
  alerts: FleetAlert[];
}

export function getDemoDashboard(): DemoDashboard {
  const now = new Date().toISOString();
  return {
    metrics: {
      efficiency: 94,
      robots: 24,
      tasks: 1284,
      onTime: 97,
      activeMissions: 18,
    },
    robots: [
      { id: 'AMR-024', role: 'Pallet Carrier', efficiency: 98, completedTasks: 86, status: 'Active', batteryHealth: 82, taskCompletion: 74, accentColor: 'orange', hasCargo: true, pathIndex: 0, initialProgress: 0.14, speed: 0.015 },
      { id: 'AMR-011', role: 'Shelf Runner', efficiency: 95, completedTasks: 73, status: 'Picking', batteryHealth: 76, taskCompletion: 61, accentColor: 'green', hasCargo: true, pathIndex: 1, initialProgress: 0.42, speed: 0.012 },
      { id: 'AMR-007', role: 'Pallet Carrier', efficiency: 92, completedTasks: 64, status: 'Active', batteryHealth: 68, taskCompletion: 55, accentColor: 'orange', hasCargo: false, pathIndex: 2, initialProgress: 0.68, speed: 0.013 },
      { id: 'AMR-031', role: 'Sorter', efficiency: 90, completedTasks: 58, status: 'Charging', batteryHealth: 34, taskCompletion: 88, accentColor: 'green', hasCargo: false, pathIndex: 3, initialProgress: 0.25, speed: 0.01 },
      { id: 'AMR-018', role: 'Shelf Runner', efficiency: 88, completedTasks: 49, status: 'Idle', batteryHealth: 91, taskCompletion: 40, accentColor: 'orange', hasCargo: false, pathIndex: 4, initialProgress: 0.83, speed: 0.011 },
    ],
    activityColumns: [
      { id: 1, day: 'Mon', dots: 8, dateLabel: 'Mon', missions: 164, delta: '+4%' },
      { id: 2, day: 'Tue', dots: 10, dateLabel: 'Tue', missions: 198, delta: '+7%' },
      { id: 3, day: 'Wed', dots: 9, dateLabel: 'Wed', missions: 181, delta: '+2%' },
      { id: 4, day: 'Thu', dots: 12, dateLabel: 'Thu', missions: 226, delta: '+11%', highlighted: true },
      { id: 5, day: 'Fri', dots: 11, dateLabel: 'Fri', missions: 214, delta: '+8%' },
      { id: 6, day: 'Sat', dots: 7, dateLabel: 'Sat', missions: 142, delta: '-3%' },
      { id: 7, day: 'Sun', dots: 6, dateLabel: 'Sun', missions: 119, delta: '-5%' },
    ],
    alerts: [
      {
        id: 1,
        zoneName: 'Warehouse A: Zone B',
        robotId: 'AMR-031',
        title: 'Demo alert: battery low',
        description: 'Sample alert — AMR-031 is charging in the demo fleet.',
        severity: 'warning',
        acknowledged: false,
        createdAt: now,
      },
      {
        id: 2,
        zoneName: 'Warehouse A: Zone B',
        robotId: 'AMR-024',
        title: 'Demo alert: mission on track',
        description: 'Sample alert — pallet move progressing as planned.',
        severity: 'info',
        acknowledged: false,
        createdAt: now,
      },
    ],
  };
}
