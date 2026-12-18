import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

export default function PerformanceChart() {

    const performanceData = [
  { month: "Jan", target: 80, achieved: 72 },
  { month: "Feb", target: 85, achieved: 90 },
];

    return (
        <ResponsiveContainer width="100%" height={320}>
            <LineChart data={performanceData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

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