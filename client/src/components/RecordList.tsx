import React from "react";
import type { RecordType } from "../types/RecordTypes";

type Props = {
  records: RecordType[];
  selectedRecord: RecordType | null;
  onSelect: (record: RecordType) => void;
};

const RecordList: React.FC<Props> = ({ records, selectedRecord, onSelect }) => {
  return (
    <div className="record-list">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr
              key={record.id}
              className={`row ${selectedRecord?.id === record.id ? "selected" : ""}`}
              onClick={() => onSelect(record)}>
              <td>{record.name}</td>
              <td>{record.category}</td>
              <td>{record.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecordList;
