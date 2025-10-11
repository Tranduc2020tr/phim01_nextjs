"use client";
import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Tooltip } from 'recharts';
import './smailchartbox.scss';
import { SmailchartboxData } from '../data/SmailchartboxData';

interface SmailchartboxProps {
    title?: string;
    chartData?: Array<{
        name: string;
        profit: number;
    }>;
    color?: string;
}

const Smailchartbox = ({ 
    title = 'Profit Earned',
    chartData = [
        { name: 'Jan', profit: 4000 },
        { name: 'Feb', profit: 3000 },
        { name: 'Mar', profit: 2000 },
        { name: 'Apr', profit: 2780 },
        { name: 'May', profit: 2390 },
        { name: 'Jun', profit: 1890 },
        { name: 'Jul', profit: 3490 },
    ],
    color = '#8b7fc4'
}: SmailchartboxProps) => {

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="custom-tooltip">
                    profit : {payload[0].value}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="small-chart-box">
            <h2 className="chart-title">{title}</h2>
            
            <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                        data={chartData}
                        margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                    >
                        <Tooltip 
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                        />
                        <Bar 
                            dataKey="profit" 
                            fill={color}
                            radius={[4, 4, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Smailchartbox;