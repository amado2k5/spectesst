// Photo model
// T010

export class Photo {
  constructor({ photo_id, album_id, file_path, metadata }) {
    this.photo_id = photo_id;
    this.album_id = album_id;
    this.file_path = file_path;
    this.metadata = metadata || {};
  }
}
