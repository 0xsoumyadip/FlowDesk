import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Pie, PieChart, ResponsiveContainer } from "recharts";

const taskData = [
  { status: "Planning", value: 4 },
  { status: "In Progress", value: 7 },
  { status: "Done", value: 12 },
  { status: "Delayed", value: 3 },
];

export default function TasksCard () {
    return (
        <Card>
    <CardHeader>
        <CardTitle>Tasks</CardTitle>
    </CardHeader>

    <CardContent>

        <ResponsiveContainer width="100%" height={300}>
            <PieChart>

                <Pie
                    data={taskData}
                    dataKey="value"
                    nameKey="status"
                    innerRadius={70}
                    outerRadius={110}
                />

            </PieChart>
        </ResponsiveContainer>

    </CardContent>
</Card>
    )
}