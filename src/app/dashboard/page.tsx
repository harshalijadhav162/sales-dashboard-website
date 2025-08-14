'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/templates/DashboardLayout';
import SalesSummary from '@/components/organisms/SalesSummary';
import SalesChart from '@/components/organisms/SalesChart';
import ChartSelector from '@/components/molecules/ChartSelector';
import FilterInput from '@/components/molecules/FilterInput';
import { mockSalesData, getAllSalesData } from '@/data/mockData';
import { ChartType, SalesData, YearlySales } from '@/types/sales';

export default function Dashboard() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [selectedChart, setSelectedChart] = useState<ChartType>({ type: 'bar', label: 'Bar Chart' });
  const [threshold, setThreshold] = useState<string>('');
  const [filteredData, setFilteredData] = useState<SalesData[]>([]);
  const [yearlyData, setYearlyData] = useState<YearlySales[]>(mockSalesData);

  useEffect(() => {
    const currentYearData = yearlyData.find(data => data.year === selectedYear);
    if (currentYearData) {
      let data = currentYearData.monthlyData;
      
      if (threshold) {
        const thresholdValue = parseInt(threshold);
        data = data.filter(item => item.sales >= thresholdValue);
      }
      
      setFilteredData(data);
    }
  }, [selectedYear, threshold, yearlyData]);

  const handleChartChange = (chartType: ChartType) => {
    setSelectedChart(chartType);
  };

  const handleThresholdChange = (value: string) => {
    setThreshold(value);
  };

  const handleApplyFilter = () => {
    // Filter is applied automatically via useEffect
  };

  const handleClearFilter = () => {
    setThreshold('');
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
  };

  const currentYearData = yearlyData.find(data => data.year === selectedYear);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Sales Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Track your sales performance across different years
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <ChartSelector 
              selectedChart={selectedChart}
              onChartChange={handleChartChange}
            />
            <FilterInput 
              threshold={threshold}
              onThresholdChange={handleThresholdChange}
              onApplyFilter={handleApplyFilter}
              onClearFilter={handleClearFilter}
            />
          </div>
        </div>

        {/* Year Selector */}
        <div className="flex gap-2">
          {yearlyData.map((yearData) => (
            <button
              key={yearData.year}
              onClick={() => handleYearChange(yearData.year)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedYear === yearData.year
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {yearData.year}
            </button>
          ))}
        </div>
        
        <SalesSummary 
          yearlyData={yearlyData}
          selectedYear={selectedYear}
        />
        
        {currentYearData && (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <SalesChart 
              data={filteredData}
              chartType={selectedChart.type}
              title={`${selectedYear} Sales Performance`}
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
