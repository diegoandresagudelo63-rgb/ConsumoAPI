async function obtenerProductos() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const datos = await response.json();
    console.log(datos);

    const productos = datos.map(({ id, title, price, category }) => {
      return { id, title, price, category };
    });

    localStorage.setItem("productos", JSON.stringify(productos));

    const guardados = JSON.parse(localStorage.getItem("productos"));
    const contenedor = document.getElementById("contenedor");

    const tabla = document.createElement("table");
    tabla.innerHTML = `
      <thead>
        <tr>
          <th>ID</th>
          <th>Titulo</th>
          <th>Precio</th>
          <th>Categoria</th>
        </tr>
      </thead>
      <tbody id="cuerpo"></tbody>
    `;
    contenedor.appendChild(tabla);

    const cuerpo = document.getElementById("cuerpo");

    guardados.forEach(({ id, title, price, category }) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${id}</td>
        <td>${title}</td>
        <td>$${price}</td>
        <td>${category}</td>
      `;
      cuerpo.appendChild(tr);
    });
    contenedor.appendChild(tabla);

  } catch (error) {
    console.log("Error:", error);
  }
}

obtenerProductos();
