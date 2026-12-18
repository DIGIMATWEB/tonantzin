// Solo fotografías de reseñas verificadas, con autorización y crédito.
// Cada entrada local requiere archivo, descripcion, autor y enlace a la reseña.
const fotosDeResenas = [];
for (const {archivo, descripcion, autor, enlace} of fotosDeResenas) {
  const marco = document.createElement("figure");
  const imagen = new Image();
  imagen.loading = "lazy";
  imagen.alt = descripcion;
  imagen.src = archivo;
  const credito = document.createElement("figcaption");
  const origen = document.createElement("a");
  origen.href = enlace;
  origen.textContent = autor + " · Reseña en Google Maps";
  credito.append(origen);
  marco.append(imagen, credito);
  document.querySelector("#galeria").append(marco);
}
