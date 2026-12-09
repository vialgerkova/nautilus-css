async function loadAlbums() {
  var box = document.getElementById("albums-list");

  try {
    var response = await fetch("data/albums.json");
    if (!response.ok) {
      throw new Error("файл не найден (код " + response.status + ")");
    }
    var albums = await response.json();

    albums.forEach(function (album) {
      var card = document.createElement("article");
      card.className = "card";
      card.innerHTML =
        '<img src="' + album.cover + '" alt="Обложка альбома «' + album.title + '»">' +
        "<h3>" + album.title + "</h3>" +
        '<p class="year">' + album.year + "</p>" +
        "<p>" + album.description + "</p>";
      box.appendChild(card);
    });
  } catch (error) {
    box.textContent = "Не удалось загрузить данные: " + error.message;
  }
}

loadAlbums();