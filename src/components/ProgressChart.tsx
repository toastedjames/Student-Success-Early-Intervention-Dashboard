import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Sep", attendance: 78, engagement: 65 },
  { month: "Oct", attendance: 80, engagement: 68 },
  { month: "Nov", attendance: 76, engagement: 70 },
  { month: "Dec", attendance: 82, engagement: 74 },
  { month: "Jan", attendance: 84, engagement: 78 },
  { month: "Feb", attendance: 86, engagement: 82 },
];

function ProgressChart() {
  return (
    <div className="progress-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -20,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis domain={[0, 100]} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="attendance"
            stroke="#2563eb"
            strokeWidth={3}
            name="Attendance"
            dot={{ r: 4 }}
          />

          <Line
            type="monotone"
            dataKey="engagement"
            stroke="#16a34a"
            strokeWidth={3}
            name="Engagement"
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProgressChart;