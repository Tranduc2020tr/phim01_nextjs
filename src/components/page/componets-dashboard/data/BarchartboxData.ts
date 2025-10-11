// Barchartbox data interface
export interface BarchartboxData {
    title: string;
    chartData: Array<{
        name: string;
        value: number;
    }>;
    colors: string[];
}

// Barchartbox data
export const barchartboxData: BarchartboxData = {
    title: 'Leads by Source',
    chartData: [
        { name: 'Mobile', value: 400 },
        { name: 'Desktop', value: 300 },
        { name: 'Laptop', value: 300 },
        { name: 'Tablet', value: 200 },
    ],
    colors: ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']
};
