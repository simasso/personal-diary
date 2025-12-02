const DIARY = "Diary";

export function storeEntry(entry) {
  const entries = loadStorage();
  entries.push(entry);
  writeStorage(entries);
}

export function writeStorage(entries) {
  localStorage.setItem(DIARY, JSON.stringify(entries));
}

export function loadStorage() {
  const ret = JSON.parse(localStorage.getItem(DIARY)) ?? [];
  console.log("ret:", ret);
  return ret;
}
