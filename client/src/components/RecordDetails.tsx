import React from "react";
import type { ChangeEvent } from "react";
import type { RecordType } from "../types/RecordTypes";

type Props = {
  form: RecordType;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSave: () => void;
};

const RecordDetails: React.FC<Props> = ({ form, onChange, onSave }) => {
  return (
    <div className="details-panel">
      <h2>Record Details</h2>

      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input id="name" className="input" name="name" value={form.name} onChange={onChange} />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <input id="category" className="input" name="category" value={form.category} onChange={onChange} />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <input id="status" className="input" name="status" value={form.status} onChange={onChange} />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          className="textarea"
          name="description"
          value={form.description}
          onChange={onChange}
        />
      </div>

      <button className="save-button" onClick={onSave}>
        Save
      </button>
    </div>
  );
};

export default RecordDetails;
