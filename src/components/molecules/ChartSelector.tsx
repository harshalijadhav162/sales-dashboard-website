import React from 'react';
import Button from '@/components/atoms/Button';
import { ChartType } from '@/types/sales';

interface ChartSelectorProps {
  selectedChart: ChartType;
  onChartChange: (chartType: ChartType) => void;
}

const chartTypes: ChartType[] = [
  { type: 'bar', label: 'Bar Chart' },
  { type: 'line', label: 'Line Chart' },
  { type: 'pie', label: 'Pie Chart' }
];

const ChartSelector: React.FC<ChartSelectorProps> = ({ selectedChart, onChartChange }) => {
  return (
    <div className="flex gap-2">
      {chartTypes.map((chartType) => (
        <Button
          key={chartType.type}
          variant={selectedChart.type === chartType.type ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onChartChange(chartType)}
        >
          {chartType.label}
        </Button>
      ))}
    </div>
  );
};

export default ChartSelector;
