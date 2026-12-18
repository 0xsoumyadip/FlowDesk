import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const worklogs = [
  { day: "Mon", hours: 6 },
  { day: "Tue", hours: 8 },
  { day: "Wed", hours: 7 },
  { day: "Thu", hours: 9 },
  { day: "Fri", hours: 6 },
];

export default function WorkLogChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={worklogs}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />

        <Bar dataKey="hours" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
