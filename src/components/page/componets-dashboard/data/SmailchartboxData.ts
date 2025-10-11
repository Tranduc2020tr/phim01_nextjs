// Smailchartbox data interface
export interface SmailchartboxData {
    title: string;
    chartData: Array<{
        name: string;
        profit: number;
    }>;
    color: string;
}

// Smailchartbox data
export const smailchartboxData: SmailchartboxData = {
    title: 'Profit Earned',
    chartData: [
        { name: 'Jan', profit: 4000 },
        { name: 'Feb', profit: 3000 },
        { name: 'Mar', profit: 2000 },
        { name: 'Apr', profit: 2780 },
        { name: 'May', profit: 2390 },
        { name: 'Jun', profit: 1890 },
        { name: 'Jul', profit: 3490 },
    ],
    color: '#8b7fc4'
};
