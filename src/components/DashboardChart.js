import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

function DashboardChart({ data }) {
    return (
        <BarChart width={500} height={300} data={data}>
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <Bar dataKey="value" fill="#fc6514" />
        </BarChart>
    );
}

export default DashboardChart;