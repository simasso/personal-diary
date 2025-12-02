import React from "react";

export const Header = () => {
  const showNewEntryDialog = () =>
    document.getElementById("new_entry_dialog").showModal();
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <a className="text-xl">Personal Diary</a>
      </div>
      <div className="navbar-end">
        <a className="btn" onClick={showNewEntryDialog}>
          New Entry
        </a>
      </div>
    </div>
  );
};
