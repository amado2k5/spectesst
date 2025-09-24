// Album service for grouping and merging by date
// T011

export function groupAlbumsByDate(albums) {
  const grouped = {};
  albums.forEach(album => {
    if (!grouped[album.date]) {
      grouped[album.date] = album;
    } else {
      // Merge albums with same date
      grouped[album.date].photos = grouped[album.date].photos.concat(album.photos);
    }
  });
  return Object.values(grouped);
}
