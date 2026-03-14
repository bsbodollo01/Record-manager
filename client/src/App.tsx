import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import "./App.css";

import type { RecordType } from "./types/RecordTypes";
import Summary from "./components/Summary";
import RecordList from "./components/RecordList";
import RecordDetails from "./components/RecordDetails";

function App() {
  const [records, setRecords] = useState<RecordType[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<RecordType | null>(null);
  const [form, setForm] = useState<RecordType | null>(null);

  useEffect(() => {
    fetch("http://localhost:5088/records")
      .then((res) => res.json())
      .then((data: RecordType[]) => setRecords(data));
  }, []);

  const handleSelect = (record: RecordType) => {
    setSelectedRecord(record);
    setForm({ ...record });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!form) return;
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSave = async () => {
    if (!form) return;

    const response = await fetch(`http://localhost:5088/records/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const updatedRecord: RecordType = await response.json();
    setRecords((prev) => prev.map((r) => (r.id === updatedRecord.id ? updatedRecord : r)));
    setSelectedRecord(updatedRecord);
  };

  return (
    <div className="app-container">
      <h1>Record Manager</h1>

      <Summary records={records} selectedRecord={selectedRecord} />

      <div className="main-layout">
        <RecordList records={records} selectedRecord={selectedRecord} onSelect={handleSelect} />
        {form && <RecordDetails form={form} onChange={handleChange} onSave={handleSave} />}
      </div>
    </div>
  );
}

export default App;
