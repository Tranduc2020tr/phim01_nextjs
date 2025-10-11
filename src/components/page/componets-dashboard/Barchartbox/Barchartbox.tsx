"use client";
import React from 'react';
import { Cell, Pie, PieChart } from 'recharts';
import './barchartbox.scss';
import { BarchartboxData } from '../data/BarchartboxData';

interface BarchartboxProps {
    title?: string;
    chartData?: Array<{
        name: string;
        value: number;
    }>;
    colors?: string[];
}

const Barchartbox = ({ 
    title = 'Leads by Source',
    chartData = [
        { name: 'Mobile', value: 400 },
        { name: 'Desktop', value: 300 },
        { name: 'Laptop', value: 300 },
        { name: 'Tablet', value: 200 },
    ],
    colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']
}: BarchartboxProps) => {

  return (
    <div className="barchartbox">
      <h2>{title}</h2>
      
      <div className="chart-container">
        <PieChart width={250} height={250}>
          <Pie
            data={chartData}
            cx={125}
            cy={125}
            innerRadius={70}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            startAngle={90}
            endAngle={450}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${entry.name}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>

      <div className="legend">
        {chartData.map((entry, index) => (
          <div key={entry.name} className="legend-item">
            <div className={`legend-dot ${entry.name.toLowerCase()}`}></div>
            <span className="legend-label">{entry.name}</span>
            <span className="legend-value">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Barchartbox;