"use client";
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './bigchartbox.scss';
import { BigchartboxData } from '../data';

interface BigchartboxProps {
    title?: string;
    chartData?: Array<{
        day: string;
        revenue1: number;
        revenue2: number;
        revenue3: number;
    }>;
    colors?: {
        revenue1: string;
        revenue2: string;
        revenue3: string;
    };
    gradients?: {
        color1: string;
        color2: string;
        color3: string;
    };
}

const Bigchartbox = ({ 
    title = 'Revenue Analytics',
    chartData = [
        { day: 'Sun', revenue1: 3000, revenue2: 2000, revenue3: 3000 },
        { day: 'Mon', revenue1: 2000, revenue2: 1500, revenue3: 2500 },
        { day: 'Tue', revenue1: 4500, revenue2: 8000, revenue3: 1500 },
        { day: 'Wed', revenue1: 2000, revenue2: 5000, revenue3: 1500 },
        { day: 'Thu', revenue1: 2000, revenue2: 4000, revenue3: 1500 },
        { day: 'Fri', revenue1: 2000, revenue2: 4000, revenue3: 1500 },
        { day: 'Sat', revenue1: 2500, revenue2: 4000, revenue3: 1500 },
    ],
    colors = {
        revenue1: '#4A5568',
        revenue2: '#5A7C7C',
        revenue3: '#A07855'
    },
    gradients = {
        color1: '#4A5568',
        color2: '#5A7C7C',
        color3: '#A07855'
    }
}: BigchartboxProps) => {

    return (
        <div className="revenue-analytics">
            <div className="revenue-analytics__container">
                <h2 className="revenue-analytics__title">{title}</h2>
                
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={chartData}
                        margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
                    >
                        <defs>
                            <linearGradient id="color1" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={gradients.color1} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={gradients.color1} stopOpacity={0.3}/>
                            </linearGradient>
                            <linearGradient id="color2" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={gradients.color2} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={gradients.color2} stopOpacity={0.3}/>
                            </linearGradient>
                            <linearGradient id="color3" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={gradients.color3} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={gradients.color3} stopOpacity={0.3}/>
                            </linearGradient>
                        </defs>
                        
                        <XAxis 
                            dataKey="day" 
                            stroke="#94a3b8"
                            tick={{ fill: '#94a3b8' }}
                            axisLine={{ stroke: '#475569' }}
                        />
                        <YAxis 
                            stroke="#94a3b8"
                            tick={{ fill: '#94a3b8' }}
                            axisLine={{ stroke: '#475569' }}
                            domain={[0, 10000]}
                            ticks={[0, 2500, 5000, 7500, 10000]}
                        />
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: '#1e293b', 
                                border: '1px solid #475569',
                                borderRadius: '6px',
                                color: '#fff'
                            }}
                        />
                        
                        <Area 
                            type="monotone" 
                            dataKey="revenue1" 
                            stackId="1" 
                            stroke={colors.revenue1} 
                            fill="url(#color1)" 
                            strokeWidth={2}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="revenue2" 
                            stackId="1" 
                            stroke={colors.revenue2} 
                            fill="url(#color2)" 
                            strokeWidth={2}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="revenue3" 
                            stackId="1" 
                            stroke={colors.revenue3} 
                            fill="url(#color3)" 
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Bigchartbox;