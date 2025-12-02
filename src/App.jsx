import { useState } from "react";
import "./App.css";
import { EntryGrid } from "./components/EntryGrid";
import { Header } from "./components/Header";
import { NewEntryDialog } from "./components/NewEntryDialog";
import { loadStorage } from "./modules/storage";

function App() {
  const [entries, setEntries] = useState(loadStorage);
  console.log("entries", entries);
  return (
    <>
      <Header />
      <EntryGrid entries={entries} />
      <NewEntryDialog setEntries={setEntries} />
    </>
  );
}

export default App;
