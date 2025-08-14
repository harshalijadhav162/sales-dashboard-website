export interface SalesData {
  id: string;
  month: string;
  year: number;
  sales: number;
  revenue: number;
  profit: number;
  category: string;
}

export interface YearlySales {
  year: number;
  totalSales: number;
  totalRevenue: number;
  totalProfit: number;
  monthlyData: SalesData[];
}

export interface ChartType {
  type: 'bar' | 'line' | 'pie';
  label: string;
}
