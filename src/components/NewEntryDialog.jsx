import React from "react";

export const NewEntryDialog = () => {
  const saveEntry = () => {};

  return (
    <dialog id="new_entry_dialog" className="modal">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Add a new entry!</h3>
        <div className="modal-action justify-center">
          <form method="dialog">
            <fieldset className="fieldset w-80">
              <label className="label">Title</label>
              <input type="text" className="input" required />
              <label className="label">Date</label>
              <input type="date" className="input" required />
              <label className="label">Image</label>
              <input type="url" className="input" required />
              <label className="label">Content</label>
              <textarea className="textarea" required />
              <button className="btn btn-neutral mt-4" onClick={saveEntry}>
                Save Entry
              </button>
            </fieldset>
          </form>
        </div>
      </div>
    </dialog>
  );
};
