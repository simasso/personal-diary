export class Entry {
  title;
  date;
  url;
  content;
  constructor(title, date, url, content) {
    this.title = title ?? "";
    this.date = date ? this.parseDate(date) : new Date();
    this.url = url ? url : this.randomPic();
    this.content = content ?? "";
  }
  parseDate(s = "") {
    const parts = s.split(".");
    let ret = new Date();
    ret.year = parts[2];
    ret.month = parts[1];
    ret.day = parts[0];
    return ret;
  }
  randomPic() {
    const randomId = Math.floor(Math.random() * 200);
    return `https://picsum.photos/id/${randomId}/400`;
  }
}
