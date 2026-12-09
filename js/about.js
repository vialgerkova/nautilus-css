function personCard(person) {
  var links = "";
  person.links.forEach(function (link) {
    links += '<li><a href="' + link.url + '" target="_blank" rel="noopener">' +
             link.text + "</a></li>";
  });

  return (
    '<article class="person">' +
      '<img class="avatar" src="' + person.photo + '" alt="' + person.name + '">' +
      '<div class="person-text">' +
        '<p class="role">' + person.role + "</p>" +
        "<h3>" + person.name + "</h3>" +
        '<p><a href="mailto:' + person.email + '">' + person.email + "</a></p>" +
        "<ul>" + links + "</ul>" +
      "</div>" +
    "</article>"
  );
}

async function loadAbout() {
  var programBox = document.getElementById("program-box");
  var peopleBox = document.getElementById("people-box");

  try {
    var response = await fetch("data/about.json");
    if (!response.ok) {
      throw new Error("файл не найден (код " + response.status + ")");
    }
    var data = await response.json();

    programBox.innerHTML =
      "<h3>" + data.program.name + "</h3>" +
      "<p>" + data.program.description + "</p>" +
      '<p><a href="' + data.program.url + '" target="_blank" rel="noopener">Сайт образовательной программы</a></p>';

    data.people.forEach(function (person) {
      peopleBox.innerHTML += personCard(person);
    });
  } catch (error) {
    programBox.textContent = "Не удалось загрузить данные: " + error.message;
  }
}

loadAbout();