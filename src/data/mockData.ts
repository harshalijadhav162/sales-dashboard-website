import { SalesData, YearlySales } from '@/types/sales';

// Mock data based on Kaggle sales datasets
const generateMonthlyData = (year: number): SalesData[] => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  
  const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'];
  
  return months.map((month, index) => {
    const baseSales = Math.floor(Math.random() * 5000) + 2000;
    const revenue = baseSales * (Math.random() * 0.4 + 0.6); // 60-100% of sales
    const profit = revenue * (Math.random() * 0.3 + 0.1); // 10-40% of revenue
    
    return {
      id: `${year}-${index + 1}`,
      month,
      year,
      sales: baseSales,
      revenue: Math.round(revenue),
      profit: Math.round(profit),
      category: categories[Math.floor(Math.random() * categories.length)]
    };
  });
};

export const mockSalesData: YearlySales[] = [
  {
    year: 2022,
    totalSales: 45678,
    totalRevenue: 38945,
    totalProfit: 12345,
    monthlyData: generateMonthlyData(2022)
  },
  {
    year: 2023,
    totalSales: 52345,
    totalRevenue: 44567,
    totalProfit: 15678,
    monthlyData: generateMonthlyData(2023)
  },
  {
    year: 2024,
    totalSales: 61234,
    totalRevenue: 52345,
    totalProfit: 18901,
    monthlyData: generateMonthlyData(2024)
  }
];

export const getAllSalesData = (): SalesData[] => {
  return mockSalesData.flatMap(yearData => yearData.monthlyData);
};
