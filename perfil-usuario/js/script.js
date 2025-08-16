$(function () {
$("#btn-fondo").on("click", function () {
  const $body = $("body");
  const gris = "rgb(200, 200, 200)";  // gris medio
  const blanco = "rgb(248, 249, 250)"; // el que definiste en :root como --fondo

  const actual = $body.css("background-color");

  if (actual === blanco || actual === "rgba(0, 0, 0, 0)") {
    $body.css("background-color", gris);
    localStorage.setItem("colorFondo", gris);
  } else {
    $body.css("background-color", blanco);
    localStorage.setItem("colorFondo", blanco);
  }
});

  const $form = $("#form-agregar");
  const $input = $("#nuevo-rasgo");
  const $tabla = $("#tabla-rasgos tbody");

  $form.on("submit", function (e) {
    e.preventDefault();
    const texto = ($input.val() || "").trim();

    if (!texto) {
      $input.addClass("is-invalid");
      $input.focus();
      return;
    }
    $input.removeClass("is-invalid");

    const $fila = $("<tr>").append($("<td>").text(texto));
    $tabla.append($fila);
    $input.val("").focus();
  });

  $input.on("input", function () {
    if ($(this).val().trim()) $(this).removeClass("is-invalid");
  });
});