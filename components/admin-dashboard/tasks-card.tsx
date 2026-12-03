import { PieChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Pie, ResponsiveContainer } from "recharts";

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