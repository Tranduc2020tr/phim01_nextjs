// String type for box configuration
export type BoxType = 'users' | 'product' | 'conversion' | 'revenue';

// Data structure for chart boxes
export interface ChartBoxData {
    type: BoxType;
    title: string;
    value: string;
    percentage: string;
    icon: string;
    dataKey: string;
    color: string;
    chartData: Array<{
        name: string;
        [key: string]: any;
    }>;
}

// Fixed data for each box
export const fixedNumber = {
    users: 1200,
    product: 3000,
    conversion: 5000,
    revenue: 15000
};  // Different fixed numbers for each type of box

export const fixedColor = {
    users: '#8884d8',
    product: '#82ca9d',
    conversion: '#ff7300',
    revenue: '#00ff88'
};  // Different colors for each box

export const fixedPercentage = {
    users: '25%',
    product: '30%',
    conversion: '40%',
    revenue: '50%'
};  // Different percentages for each box

export const formatNumber = (num: number) => num.toLocaleString();

// Generate fixed chart data for each box
export const generateChartData = (dataKey: string) => {
    const data = {
        users: [
            { name: 'Week 1', users: 2400 },
            { name: 'Week 2', users: 1398 },
            { name: 'Week 3', users: 9800 },
            { name: 'Week 4', users: 3908 },
            { name: 'Week 5', users: 4800 },
            { name: 'Week 6', users: 3800 },
            { name: 'Week 7', users: 4300 }
        ],
        product: [
            { name: 'Week 1', product: 200 },
            { name: 'Week 2', product: 300 },
            { name: 'Week 3', product: 400 },
            { name: 'Week 4', product: 350 },
            { name: 'Week 5', product: 500 },
            { name: 'Week 6', product: 450 },
            { name: 'Week 7', product: 600 }
        ],
        conversion: [
            { name: 'Week 1', conversion: 10000 },
            { name: 'Week 2', conversion: 12000 },
            { name: 'Week 3', conversion: 15000 },
            { name: 'Week 4', conversion: 13000 },
            { name: 'Week 5', conversion: 16000 },
            { name: 'Week 6', conversion: 14000 },
            { name: 'Week 7', conversion: 17000 }
        ],
        revenue: [
            { name: 'Week 1', revenue: 200000 },
            { name: 'Week 2', revenue: 220000 },
            { name: 'Week 3', revenue: 250000 },
            { name: 'Week 4', revenue: 210000 },
            { name: 'Week 5', revenue: 230000 },
            { name: 'Week 6', revenue: 240000 },
            { name: 'Week 7', revenue: 260000 }
        ]
    };
    return data[dataKey];
};

// Individual data objects for each chart box
export const chartBoxUser: ChartBoxData = {
    type: 'users',
    title: 'Total Users',
    value: formatNumber(fixedNumber.users),
    percentage: fixedPercentage.users,
    icon: '/users.svg',
    dataKey: 'users',
    color: fixedColor.users,
    chartData: generateChartData('users')
};

export const chartBoxProduct: ChartBoxData = {
    type: 'product',
    title: 'Total Products',
    value: formatNumber(fixedNumber.product),
    percentage: fixedPercentage.product,
    icon: '/users.svg',
    dataKey: 'product',
    color: fixedColor.product,
    chartData: generateChartData('product')
};

export const chartBoxConversion: ChartBoxData = {
    type: 'conversion',
    title: 'Total Conversion',
    value: formatNumber(fixedNumber.conversion),
    percentage: fixedPercentage.conversion,
    icon: '/users.svg',
    dataKey: 'conversion',
    color: fixedColor.conversion,
    chartData: generateChartData('conversion')
};

export const chartBoxRevenue: ChartBoxData = {
    type: 'revenue',
    title: 'Total Revenue',
    value: `$${formatNumber(fixedNumber.revenue)}`,
    percentage: fixedPercentage.revenue,
    icon: '/users.svg',
    dataKey: 'revenue',
    color: fixedColor.revenue,
    chartData: generateChartData('revenue')
};

// Default data for fallback
export const defaultChartBoxData: ChartBoxData = {
    type: 'users',
    title: 'Total Users',
    value: '11,238',
    percentage: '45%',
    icon: '/users.svg',
    dataKey: 'users',
    color: '#8884d8',
    chartData: [
        { name: 'Week 1', users: 2400 },
        { name: 'Week 2', users: 1398 },
        { name: 'Week 3', users: 9800 },
        { name: 'Week 4', users: 3908 },
        { name: 'Week 5', users: 4800 },
        { name: 'Week 6', users: 3800 },
        { name: 'Week 7', users: 4300 },
    ]
};
