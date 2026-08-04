/**
 * Carga y renderiza las noticias publicadas desde el CMS.
 * Lee datos/noticias.json (generado/editado por Decap CMS) y
 * construye tarjetas HTML semánticas dentro de #noticias-lista.
 */
async function cargarNoticias() {
  const contenedor = document.getElementById("noticias-lista");
  if (!contenedor) return; // La página actual no tiene sección de noticias

  try {
    const respuesta = await fetch("/datos/noticias.json", { cache: "no-store" });

    if (!respuesta.ok) {
      throw new Error(`No se pudo obtener el archivo (status ${respuesta.status})`);
    }

    const datos = await respuesta.json();
    const articulos = Array.isArray(datos.articulos) ? datos.articulos : [];

    if (articulos.length === 0) {
      contenedor.innerHTML = "<p>Aún no hay noticias publicadas.</p>";
      return;
    }

    // Ordena de la más reciente a la más antigua
    articulos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    // Construye las tarjetas de forma segura (sin innerHTML directo con datos externos)
    const fragmento = document.createDocumentFragment();

articulos.forEach((articulo) => {
  const card = document.createElement("article");
  card.className = "noticia-card";

  if (articulo.imagen) {
    const img = document.createElement("img");
    img.src = articulo.imagen;
    img.alt = articulo.titulo || "";
    img.loading = "lazy";
    card.appendChild(img);
  }

  const contenido = document.createElement("div");
  contenido.className = "noticia-card__contenido";

  const fecha = document.createElement("time");
  if (articulo.fecha) {
    fecha.dateTime = articulo.fecha;
    fecha.textContent = new Date(articulo.fecha).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  const titulo = document.createElement("h3");
  titulo.textContent = articulo.titulo || "Sin título";

  const resumen = document.createElement("p");
  resumen.textContent = articulo.resumen || "";

  contenido.append(fecha, titulo, resumen);
  
  // Etiquetas, solo si el artículo tiene al menos una
if (Array.isArray(articulo.etiquetas) && articulo.etiquetas.length > 0) {
  const listaEtiquetas = document.createElement("ul");
  listaEtiquetas.className = "noticia-card__etiquetas";

  articulo.etiquetas.forEach((etiqueta) => {
    const item = document.createElement("li");
    item.textContent = etiqueta;
    listaEtiquetas.appendChild(item);
  });

  contenido.appendChild(listaEtiquetas);
}


  // Link a LinkedIn, solo si el campo fue completado
  if (articulo.enlace_linkedin) {
    const link = document.createElement("a");
    link.href = articulo.enlace_linkedin;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "noticia-card__link";
    link.innerHTML = "Ver publicación completa <span aria-hidden=\"true\">↗</span>";
    contenido.appendChild(link);
  }

  card.appendChild(contenido);
  fragmento.appendChild(card);
});

    contenedor.innerHTML = ""; // Limpia el placeholder/loading previo
    contenedor.appendChild(fragmento);

  } catch (error) {
    // Cubre el caso de que el archivo aún no exista (primer deploy sin CMS usado todavía)
    console.error("Error al cargar noticias:", error);
    contenedor.innerHTML = "<p>No fue posible cargar las noticias en este momento.</p>";
  }
}

document.addEventListener("DOMContentLoaded", cargarNoticias);