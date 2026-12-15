"use client";

interface SparklineProps {
  points: string;
  positive?: boolean;
}

export function Sparkline({ points, positive = true }: SparklineProps) {
  return (
    <svg
      className="h-9 w-full"
      viewBox="0 0 120 36"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#15803d" : "#b91c1c"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MONTHS = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const Y_LABELS = [
  { y: 214, label: "0" },
  { y: 163, label: "₹2L" },
  { y: 112, label: "₹4L" },
  { y: 61, label: "₹6L" },
  { y: 10, label: "₹8L" },
];

export function BookingsTrendChart() {
  return (
    <div>
      <svg className="block h-auto w-full overflow-visible" viewBox="0 0 640 240" role="img" aria-label="Bookings value over the last 12 months">
        {Y_LABELS.map((item) => (
          <g key={item.label}>
            <line x1="42" x2="632" y1={item.y} y2={item.y} className="stroke-current opacity-15" />
            <text x="34" y={item.y + 4} textAnchor="end" className="fill-current text-[11px] opacity-60">
              {item.label}
            </text>
          </g>
        ))}

        {MONTHS.map((m, idx) => {
          const x = 42 + idx * 53.636;
          return (
            <text key={m} x={x} y="234" textAnchor="middle" className="fill-current text-[11px] opacity-60">
              {m}
            </text>
          );
        })}

        <path
          d="M42.0,118.0 L95.6,104.0 L149.3,88.0 L202.9,76.0 L256.5,72.0 L310.2,84.0 L363.8,92.0 L417.5,82.0 L471.1,64.0 L524.7,52.0 L578.4,38.0 L632.0,30.0 L632.0,214 L42.0,214 Z"
          fill="#117d94"
          opacity="0.10"
        />
        <path
          d="M42.0,118.0 L95.6,104.0 L149.3,88.0 L202.9,76.0 L256.5,72.0 L310.2,84.0 L363.8,92.0 L417.5,82.0 L471.1,64.0 L524.7,52.0 L578.4,38.0 L632.0,30.0"
          fill="none"
          stroke="#117d94"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M42.0,142.0 L95.6,148.0 L149.3,134.0 L202.9,122.0 L256.5,118.0 L310.2,128.0 L363.8,138.0 L417.5,126.0 L471.1,132.0 L524.7,118.0 L578.4,104.0 L632.0,98.0"
          fill="none"
          stroke="#58dce8"
          strokeWidth="2.2"
          strokeDasharray="5 5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>

      <div className="mt-3 flex flex-wrap gap-4 text-xs opacity-75">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[#117d94]" />
          This year
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[#58dce8]" />
          Last year
        </span>
      </div>
    </div>
  );
}

const REGION_SLICES = [
  { label: "Munnar 30%", color: "#117d94", d: "M90,28 A62,62 0 0 1 148.9,109.1" },
  { label: "Alappuzha 25%", color: "#58dce8", d: "M148.9,109.2 A62,62 0 0 1 68.2,148.0" },
  { label: "Thekkady 18%", color: "#D97706", d: "M68.1,148.0 A62,62 0 0 1 28.0,91.0" },
  { label: "Wayanad 15%", color: "#f43f5e", d: "M28.0,90.9 A62,62 0 0 1 51.0,41.6" },
  { label: "Kochi & Coast 12%", color: "#CBD5E1", d: "M51.1,41.5 A62,62 0 0 1 89.9,28.0" },
];

export function DestinationDonutChart({ total }: { total: number }) {
  return (
    <div>
      <svg
        className="mx-auto block h-auto w-full max-w-[180px]"
        viewBox="0 0 180 180"
        role="img"
        aria-label="Trips by Kerala destination"
      >
        {REGION_SLICES.map((slice) => (
          <path
            key={slice.label}
            d={slice.d}
            fill="none"
            stroke={slice.color}
            strokeWidth="22"
          />
        ))}
        <text
          x="90"
          y="88"
          textAnchor="middle"
          className="fill-current text-[22px] font-bold"
        >
          {total}
        </text>
        <text x="90" y="106" textAnchor="middle" className="fill-current text-xs opacity-60">
          trips
        </text>
      </svg>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs opacity-80">
        {REGION_SLICES.map((slice) => (
          <span key={slice.label} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: slice.color }}
            />
            {slice.label}
          </span>
        ))}
      </div>
    </div>
  );
}
