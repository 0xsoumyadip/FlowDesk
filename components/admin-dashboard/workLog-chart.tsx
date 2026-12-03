import { Bar, BarChart, Tooltip, XAxis, YAxis } from "recharts";

export default function WorkLogChart() {
  return (
    <BarChart data={worklogs}>
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />

      <Bar dataKey="hours" radius={[6, 6, 0, 0]} />
    </BarChart>
  );
}
