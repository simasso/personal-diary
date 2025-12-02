const DIARY = "Diary";

export function storeEntry(entry) {
  const entries = loadStorage();
  entries.push(entry);
  localStorage.setItem(DIARY, entries);
}

export function loadStorage() {
  return loadStorage.getItem(DIARY);
}
