import { Activity, Battery, PackageCheck } from 'lucide-react';

export interface UtilizationStatusBucket {
  status: string;
  count: number;
  pct: number;
}

export interface UtilizationPerformer {
  id: string;
  zoneName: string;
  efficiency: number;
  completedTasks: number;
  status: string;
}

export interface FleetUtilization {
  totalRobots: number;
  statusDistribution: UtilizationStatusBucket[];
  cargo: { carrying: number; idle: number; utilizationPct: number };
  battery: { avgHealth: number; lowHealthCount: number };
  topPerformers: UtilizationPerformer[];
}

interface FleetUtilizationCardProps {
  utilization: FleetUtilization | null;
}

// Status chips reuse a single neutral treatment; the fleet's health is conveyed
// by the numbers rather than a rainbow of per-status colors.
export function FleetUtilizationCard({ utilization }: FleetUtilizationCardProps) {
  const data = utilization;
  const total = data?.totalRobots ?? 0;
  const utilizationPct = data?.cargo.utilizationPct ?? 0;
  const avgBattery = data?.battery.avgHealth ?? 0;
  const lowBattery = data?.battery.lowHealthCount ?? 0;

  return (
    <section className="bg-white/95 rounded-[28px] border border-white shadow-[0_12px_34px_rgba(24,28,22,0.055)] p-4.5 flex flex-col min-h-0">
      {/* Header */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-7 h-7 rounded-full bg-[#ededeb] flex items-center justify-center text-[#3d403b] shrink-0">
          <Activity className="w-3.5 h-3.5" />
        </div>
        <h2 className="text-[14px] font-medium tracking-[-0.01em] text-[#212422] whitespace-nowrap">
          Fleet Utilization
        </h2>
        <span className="ml-auto text-[11px] text-[#8a8d87] whitespace-nowrap">
          {total} robot{total === 1 ? '' : 's'}
        </span>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-3 gap-2.5 mt-3 shrink-0">
        <div className="rounded-[18px] bg-[#f5f5f3] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6b6e68]">
            <PackageCheck className="w-3.5 h-3.5" />
            Cargo Load
          </div>
          <div className="font-dots text-[24px] leading-tight text-[#212422] mt-1">
            {utilizationPct}%
          </div>
          <div className="text-[10px] text-[#8a8d87] mt-0.5">
            {data?.cargo.carrying ?? 0} carrying
          </div>
        </div>
        <div className="rounded-[18px] bg-[#f5f5f3] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6b6e68]">
            <Battery className="w-3.5 h-3.5" />
            Avg Battery
          </div>
          <div className="font-dots text-[24px] leading-tight text-[#212422] mt-1">
            {avgBattery}%
          </div>
          <div className="text-[10px] text-[#8a8d87] mt-0.5">
            {lowBattery} low (&lt;30%)
          </div>
        </div>
        <div className="rounded-[18px] bg-[#f5f5f3] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6b6e68]">
            <Activity className="w-3.5 h-3.5" />
            Top Status
          </div>
          <div className="text-[15px] font-medium leading-tight text-[#212422] mt-1 truncate">
            {data?.statusDistribution[0]?.status ?? '—'}
          </div>
          <div className="text-[10px] text-[#8a8d87] mt-0.5">
            {data?.statusDistribution[0]?.pct ?? 0}% of fleet
          </div>
        </div>
      </div>

      {/* Status distribution bars */}
      <div className="mt-3 space-y-1.5 shrink-0">
        {(data?.statusDistribution ?? []).slice(0, 4).map((bucket) => (
          <div key={bucket.status} className="flex items-center gap-2">
            <span className="w-[86px] shrink-0 truncate text-[11px] text-[#4a4d47]">
              {bucket.status}
            </span>
            <div className="flex-1 h-[8px] rounded-full bg-[#ededeb] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#f88966] to-[#ef542b] transition-all duration-300"
                style={{ width: `${Math.min(100, bucket.pct)}%` }}
              />
            </div>
            <span className="w-[54px] shrink-0 text-right text-[11px] text-[#6b6e68]">
              {bucket.count} · {bucket.pct}%
            </span>
          </div>
        ))}
        {total === 0 && (
          <p className="text-[11px] text-[#8a8d87]">
            No robots registered yet — utilization appears once telemetry ingests.
          </p>
        )}
      </div>

      {/* Top performers */}
      {(data?.topPerformers?.length ?? 0) > 0 && (
        <div className="mt-3 pt-3 border-t border-[#ededeb] shrink-0">
          <div className="text-[11px] font-medium text-[#6b6e68] mb-1.5">
            Top Performers
          </div>
          <ul className="space-y-1">
            {data!.topPerformers.slice(0, 3).map((p, idx) => (
              <li
                key={p.id}
                className="flex items-center gap-2 text-[11px] text-[#4a4d47]"
              >
                <span className="font-dots text-[#ef542b] w-[10px]">
                  {idx + 1}
                </span>
                <span className="font-medium text-[#212422] truncate max-w-[90px]">
                  {p.id}
                </span>
                <span className="truncate text-[#8a8d87]">{p.zoneName}</span>
                <span className="ml-auto font-dots text-[#212422]">
                  {p.efficiency}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
