import React from "react";

export const EntryCard = ({ entry }) => {
  const { title, date, url } = entry;
  const { datetime, year, month, day } = date;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={url} alt="Preview" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <time dateTime={datetime}>
          {day}.{month}.{year}
        </time>
      </div>
    </div>
  );
};
