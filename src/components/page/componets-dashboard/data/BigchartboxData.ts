// Bigchartbox data interface
export interface BigchartboxData {
    title: string;
    chartData: Array<{
        day: string;
        revenue1: number;
        revenue2: number;
        revenue3: number;
    }>;
    colors: {
        revenue1: string;
        revenue2: string;
        revenue3: string;
    };
    gradients: {
        color1: string;
        color2: string;
        color3: string;
    };
}

// Bigchartbox data
export const bigchartboxData: BigchartboxData = {
    title: 'Revenue Analytics',
    chartData: [
        { day: 'Sun', revenue1: 3000, revenue2: 2000, revenue3: 3000 },
        { day: 'Mon', revenue1: 2000, revenue2: 1500, revenue3: 2500 },
        { day: 'Tue', revenue1: 4500, revenue2: 8000, revenue3: 1500 },
        { day: 'Wed', revenue1: 2000, revenue2: 5000, revenue3: 1500 },
        { day: 'Thu', revenue1: 2000, revenue2: 4000, revenue3: 1500 },
        { day: 'Fri', revenue1: 2000, revenue2: 4000, revenue3: 1500 },
        { day: 'Sat', revenue1: 2500, revenue2: 4000, revenue3: 1500 },
    ],
    colors: {
        revenue1: '#4A5568',
        revenue2: '#5A7C7C',
        revenue3: '#A07855'
    },
    gradients: {
        color1: '#4A5568',
        color2: '#5A7C7C',
        color3: '#A07855'
    }
};
