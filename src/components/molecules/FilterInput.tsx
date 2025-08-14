import React from 'react';
import Input from '@/components/atoms/Input';
import Button from '@/components/atoms/Button';

interface FilterInputProps {
  threshold: string;
  onThresholdChange: (value: string) => void;
  onApplyFilter: () => void;
  onClearFilter: () => void;
}

const FilterInput: React.FC<FilterInputProps> = ({
  threshold,
  onThresholdChange,
  onApplyFilter,
  onClearFilter
}) => {
  return (
    <div className="flex items-end gap-3">
      <div className="flex-1">
        <Input
          type="number"
          label="Sales Threshold"
          placeholder="Enter minimum sales amount"
          value={threshold}
          onChange={onThresholdChange}
          min={0}
          step={100}
        />
      </div>
      <Button onClick={onApplyFilter} size="md">
        Apply Filter
      </Button>
      <Button onClick={onClearFilter} variant="outline" size="md">
        Clear
      </Button>
    </div>
  );
};

export default FilterInput;
