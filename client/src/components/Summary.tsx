import React from "react";
import type { RecordType } from "../types/RecordTypes";

type Props = {
  records: RecordType[];
  selectedRecord: RecordType | null;
};

const Summary: React.FC<Props> = ({ records, selectedRecord }) => {
  const totalRecords = records.length;
  const selectedCount = selectedRecord ? 1 : 0;

  const statusSummary = records.reduce<Record<string, number>>((acc, record) => {
    acc[record.status] = (acc[record.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="summary">
      <p>Total Records: {totalRecords}</p>
      <p>Selected Records: {selectedCount}</p>

      <h3>Status Summary</h3>
      {Object.entries(statusSummary).map(([status, count]) => (
        <div key={status}>
          {status}: {count}
        </div>
      ))}
    </div>
  );
};

export default Summary;
