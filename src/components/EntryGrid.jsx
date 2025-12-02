import React from "react";
import { EntryCard } from "./EntryCard";

export const EntryGrid = ({ entries }) => {
  console.log("entries: ", entries);
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
      {entries?.map((entry) => (
        <EntryCard key={entry.date} entry={entry} />
      ))}
    </div>
  );
};
