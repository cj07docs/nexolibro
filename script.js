jQuery(document).ready(function($){

    $(function () {
      const audio = $("#bg-audio").get(0);
      audio.loop = true;

      function reproducir() {
        const promesa = audio.play();
        if (promesa && typeof promesa.catch === "function") {
          promesa.catch(function () {
            $(document).one("pointerdown keydown click", function () {
              audio.play().catch(function () {});
            });
          });
        }
      }

      reproducir();
    });

    const $pages = $("#book .page");
      const total = $pages.length;
      let index = 0;

      function renderStack() {
        // Las páginas siguientes quedan apiladas debajo en orden inverso
        $pages.each(function (i) {
          if (i < index) {
            $(this).addClass("turned").css("z-index", total + i + 1);
          } else {
            $(this).removeClass("turned").css("z-index", total - i);
          }
        });

        $("#prev").prop("disabled", index === 0);
        $("#next").prop("disabled", index === total - 1);
      }

      $("#next").on("click", function () {
        if (index < total - 1) {
          index++;
          renderStack();
        }
      });

      $("#prev").on("click", function () {
        if (index > 0) {
          index--;
          renderStack();
        }
      });

      renderStack();
});