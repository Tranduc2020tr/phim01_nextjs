"use client";
import './chartbox.scss'
import Link from 'next/link'
import Image from 'next/image' // Nên dùng Image component
import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { ChartBoxData, defaultChartBoxData } from '../data';

interface ChartBoxProps {
    type?: string;
    title?: string;
    value?: string;
    percentage?: string;
    icon?: string;
    dataKey?: string;
    color?: string;
    chartData?: Array<{
        name: string;
        [key: string]: any;
    }>;
}

const Chartbox = ({ 
    type = 'users',
    title = 'Total Users',
    value = '11,238',
    percentage = '45%',
    icon = '/users.svg',
    dataKey = 'users',
    color = '#8884d8',
    chartData = defaultChartBoxData.chartData
}: ChartBoxProps) => {

    return (
        <div className="chartsBox">
            <div className="boxInfo">
                <div className="title">
                    <img src={icon} alt={`${title} icon`} />
                    <span>{title}</span>
                </div>
                <h1>{value}</h1>
                <Link href="/">
                    View All
                </Link>
            </div>
            <div className="chartInfo">
                <div className="chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <Line 
                                type="monotone" 
                                dataKey={dataKey} 
                                stroke={color} 
                                strokeWidth={2} 
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="texts">
                    <span className="percentage">{percentage}</span>
                    <span className="duration">this month</span>
                </div>
            </div>
        </div>
    )
}

export default Chartbox