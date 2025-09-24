// Album model
// T009

export class Album {
  constructor({ album_id, date, name, order, photos }) {
    this.album_id = album_id;
    this.date = date;
    this.name = name;
    this.order = order;
    this.photos = photos || [];
  }
}
