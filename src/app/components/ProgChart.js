"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", bf: 90, weight: 70 },
  { month: "Fev", bf: 90, weight: 90 },
  { month: "Mar", bf: 90, weight: 40 },
  { month: "Abr", bf: 70, weight: 100 },
  { month: "Mai", bf: 80, weight: 70 },
  { month: "Jun", bf: 100,weight: 70 },
  { month: "Jul", bf: 50, weight: 70 }, 
];

export default function ProgChart() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="bf" stroke="#1bcfa5" activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="weight" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
