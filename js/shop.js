async function loadShop() {
  var list = document.getElementById("node_for_insert");

  try {
    var response = await fetch("data/merch.json");
    if (!response.ok) {
      throw new Error("файл не найден (код " + response.status + ")");
    }
    var items = await response.json();

    items.forEach(function (item, index) {
      var li = document.createElement("li");
      li.className = "card";
      li.innerHTML =
        "<label>" +
          '<img src="' + item.image + '" alt="' + item.title + '">' +
          '<input type="radio" name="vendor_code" value="' + item.code + '"' +
            (index === 0 ? " checked" : "") + ">" +
          " " + item.title +
          '<span class="price"> — ' + item.price + " ₽</span>" +
        "</label>";
      list.appendChild(li);
    });
  } catch (error) {
    list.textContent = "Не удалось загрузить товары: " + error.message;
  }
}

loadShop();