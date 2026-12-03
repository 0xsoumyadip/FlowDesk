import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function PerformanceChart () {
    return (
        <ResponsiveContainer width="100%" height={320}>
    <LineChart data={performance}>

        <CartesianGrid strokeDasharray="3 3"/>

        <XAxis dataKey="month"/>

        <YAxis/>

        <Tooltip/>

        <Line
            dataKey="target"
            stroke="#6956E5"
        />

        <Line
            dataKey="achieved"
            stroke="#FB896B"
        />

    </LineChart>
</ResponsiveContainer>
    )
}