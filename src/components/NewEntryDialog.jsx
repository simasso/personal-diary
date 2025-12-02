// import React, { useState } from "react";
import { writeStorage } from "../modules/storage";
import { Entry } from "../modules/types";

export const NewEntryDialog = ({ setEntries }) => {
  // const [newEntry, setNewEntry] = useState(new Entry());

  // const handleChange = (e) => {
  //   const field = e.target.name;
  //   const value = e.target.value;
  //   setNewEntry({ ...newEntry, [field]: value });
  // };

  const saveEntry = (e) => {
    // e.preventDefault();
    setEntries((prev) => {
      const newEntry = new Entry(
        e.target.elements.title.value,
        e.target.elements.date.value,
        e.target.elements.url.value,
        e.target.elements.content.value
      );
      e.target.reset();
      const updatedEntries = [newEntry, ...prev];
      writeStorage(updatedEntries);
      return updatedEntries;
    });
  };

  return (
    <dialog id="new_entry_dialog" className="modal">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Add a new entry!</h3>
        <div className="modal-action justify-center">
          <form onSubmit={saveEntry} method="dialog">
            <fieldset className="fieldset w-80">
              <label className="label">Title</label>
              <input name="title" type="text" className="input" required />
              <label className="label">Date</label>
              <input name="date" type="date" className="input" required />
              <label className="label">Image</label>
              <input name="url" type="url" className="input" />
              <label className="label">Content</label>
              <textarea name="content" className="textarea" required />
              <button type="submit" className="btn btn-neutral mt-4">
                Save Entry
              </button>
            </fieldset>
          </form>
        </div>
      </div>
    </dialog>
  );
};
