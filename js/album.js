/*
  album.js
  Funcionalidad: controla el efecto de "libro/álbum" con caras front/back,
  el orden de apilamiento (z-index) y la transformación de rotación al
  hacer click en las portadas. Comentarios en español para facilitar lectura.
*/

// Elementos que representan las caras y el contenedor del libro
var front = document.querySelector('.face-front');
var back = document.querySelector('.face-back');

// Contenedor que aplica la transformación global del libro
var flip = document.querySelector('.book-content');
// Todos los elementos con clase .book (cada "libro" o tarjeta)
var uno = document.querySelectorAll('.book');
// Elementos identificados como portada
var portada = document.querySelectorAll('#portada');

// Control para z-index: contZindex aumenta para traer elementos al frente
var contZindex = 2;
// Índice inicial personalizado (se reduce para apilar hacia atrás)
var customZindex = 1;

// Iteramos todos los elementos .book y configuramos su comportamiento al clic
for (var i = 0; i < uno.length; i++) {
	uno[i].style.zIndex = customZindex;
	customZindex--;

	uno[i].addEventListener('click', function(e){

		var tgt = e.target; // elemento exacto que recibió el clic
		var unoThis = this; // la tarjeta .book sobre la que se hizo clic

		// Traer el elemento al frente
		unoThis.style.zIndex = contZindex;
		contZindex++;

		// Si se clicó la cara frontal, rotar para mostrar el reverso
		if (tgt.getAttribute('class') == 'face-front') {
			unoThis.style.zIndex = contZindex;
			contZindex +=20;
			setTimeout(function(){
				unoThis.style.transform = 'rotateY(-180deg)';
			}, 500);
		}

		// Si se clicó la cara trasera, volver a la posición inicial
		if (tgt.getAttribute("class") == 'face-back') {
			unoThis.style.zIndex = contZindex;
			contZindex +=20;

			setTimeout(function(){
				unoThis.style.transform = 'rotateY(0deg)';
			}, 500);
		}

		// Si se clicó un elemento con clase face-album, también resetear rotación
		if (tgt.getAttribute('class') == 'face-album') {
			unoThis.style.zIndex = contZindex;
			contZindex +=20;

			setTimeout(function(){
				unoThis.style.transform = 'rotateY(0deg)';
			}, 500);
		}

		// Manejo de estados de la clase del contenedor flip (animación global)
		if (tgt.getAttribute('id') == 'portada') {
			flip.classList.remove("trnsf-reset");
			flip.classList.add("trnsf");
		}
		if (tgt.getAttribute('id') == 'trsf') {
			flip.classList.remove("trnsf");
			flip.classList.add("trnsf-reset");
		}
		if (tgt.getAttribute('id') == 'album') {
			flip.classList.remove("trnsf");
			flip.classList.add("trnsf-reset");
		}

	});
}

