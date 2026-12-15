/* =====================================================
        1) CATÁLOGO DE PRODUCTOS  ← AQUÍ AGREGAS TUS ITEMS
        -----------------------------------------------------
        Cada categoría (sección) tiene:
            - id:          identificador de la sección (sin espacios)
            - nombre:      título que se muestra en la web
            - descripcion: texto corto bajo el título
            - icono:       emoji que se usa si el producto no tiene imagen
            - items:       lista de productos

        PARA AGREGAR UN PRODUCTO NUEVO:
            copia uno de los bloques { ... } dentro de "items",
            pégalo debajo (con una coma entre bloques),
            y cambia sus valores. ¡El id debe ser ÚNICO!

        PARA AGREGAR UNA SECCIÓN NUEVA:
            copia un bloque completo de categoría y cámbiale los datos.
            El menú y la sección se crean solos.
       ===================================================== */
    const CATALOGO = [
        {
        id: "decks",
        nombre: "Decks",
        descripcion: "Las tablas donde empieza todo.",
        icono: "🛹",
        items: [
          // "id" es el que usarás como clave en tu base de datos
        { id: "deck-001", nombre: "Deck 8.0",  marca: "Santa Cruz", precio: 55.00, descripcion: "Maple canadiense de 7 capas, concavo medio.", imagen: "images/decks/image.png" },
        { id: "deck-002", nombre: "Deck 8.25",       marca: "Baker",  precio: 62.00, descripcion: "Ideal para trucos técnicos y escaleras.",     imagen: "images/decks/image1.png" },
        { id: "deck-003", nombre: "Deck 8.5",    marca: "Flip", precio: 68.00, descripcion: "Más ancha para mayor estabilidad.",            imagen: "images/decks/image2.png" }
        ]
        },
        {
        id: "trucks",
        nombre: "Trucks",
        descripcion: "Giro preciso y resistencia en cada aterrizaje.",
        icono: "🔩",
        items: [
        { id: "truck-001", nombre: "Trucks azules 5.25", marca: "Superlite", precio: 42.00, descripcion: "Ejes huecos, ligeros y resistentes.", imagen: "images/trucks/image.png" },
        { id: "truck-002", nombre: "Trucks Negros 5.5",  marca: "Thunder", precio: 48.00, descripcion: "Base forjada para máxima durabilidad.", imagen: "images/trucks/image1.png" },
        { id: "truck-003", nombre: "Trucks Azul/rojo 5.0",     marca: "Shivers", precio: 39.00, descripcion: "Perfil bajo para flips más rápidos.",   imagen: "images/trucks/image2.png" }
        ]
        },
        {
        id: "ruedas",
        nombre: "Ruedas",
        descripcion: "Velocidad, agarre y durabilidad.",
        icono: "⚙️",
        items: [
        { id: "rueda-001", nombre: "Ruedas 54mm", marca: "Ugin", precio: 32.00, descripcion: "Duras, perfectas para street y parque.", imagen: "images/ruedas/image.png" },
        { id: "rueda-002", nombre: "Ruedas 58mm",  marca: "Spitfire", precio: 34.00, descripcion: "Deslizan suave en rampas y bowls.",       imagen: "images/ruedas/image1.png" },
        { id: "rueda-003", nombre: "Ruedas 52mm",   marca: "Darkstar", precio: 36.00, descripcion: "Suaves para calles ásperas y cruising.", imagen: "images/ruedas/image2.png" }
        ]
        },
        {
        id: "lijas",
        nombre: "Lijas",
        descripcion: "Agarre total bajo tus pies.",
        icono: "📄",
        items: [
        { id: "lija-001", nombre: "Lija Negra Con líneas", marca: "Grip Pro", precio: 8.00,  descripcion: "Grano estándar, larga duración.", imagen: "images/lijas/image.png" },
        { id: "lija-002", nombre: "Lija con cara mounstro", marca: "Spitfire", precio: 10.00, descripcion: "Diseños de colores con gran agarre.", imagen: "images/lijas/image1.png" },
        { id: "lija-003", nombre: "Lija telaraña", marca: "Mob Trip", precio: 9.00, descripcion: "Telaraña en blanco con lija negra", imagen: "images/lijas/image2.png" }
        ]
        },
        {
        id: "completas",
        nombre: "Patinetas Completas",
        descripcion: "Lista para rodar desde el primer día.",
        icono: "🏁",
        items: [
        { id: "completa-001", nombre: "Skate rojo 7.75", marca: "Revive", precio: 95.00,  descripcion: "Perfecta para empezar, armada y lista.", imagen: "images/skates/image.png" },
        { id: "completa-002", nombre: "Skate jarritos 8.0",   marca: "DGK",  precio: 135.00, descripcion: "Setup intermedio para street.",         imagen: "images/skates/image1.png" },
        { id: "completa-003", nombre: "Skate azul 8.25",     marca: "Santa Cruz",  precio: 189.00, descripcion: "Componentes de gama alta.",             imagen: "images/skates/image2.png" }
        ]
    }   
    ];

    /* =====================================================
    2) ESTADO DE LA TIENDA
       ===================================================== */
    let categoriaActiva = "todas"; // qué sección se está mostrando
    let textoBusqueda = "";        // lo que el usuario escribe en el buscador
    let carrito = [];              // lista de { id, cantidad }

    /* =====================================================
    3) FUNCIONES AUXILIARES
       ===================================================== */

    // Da formato de dinero: 55 -> "$55.00"
    function formatoPrecio(n) { return "$" + n.toFixed(2); }

    // Busca un producto en TODO el catálogo usando su id
    function buscarProductoPorId(id) {
    for (const cat of CATALOGO) {
        const encontrado = cat.items.find(p => p.id === id);
        if (encontrado) return { ...encontrado, categoria: cat.id };
    }
      return null; // si no existe
    }

    // Evita que texto raro rompa el HTML (seguridad básica)
    function limpiar(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
    }

    /* =====================================================
    4) MENÚ DE NAVEGACIÓN
       ===================================================== */
    function dibujarMenu() {
        const menu = document.getElementById("menu-navegacion");
        menu.innerHTML = ""; // limpia el menú antes de dibujarlo

      // Botón "Todo" + un botón por cada categoría del catálogo
        const opciones = [{ id: "todas", nombre: "Todo" }, ...CATALOGO];

        opciones.forEach(op => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.textContent = op.nombre;
        btn.id = "menu-" + op.id;                       // id del botón, ej: "menu-ruedas"
        if (op.id === categoriaActiva) btn.classList.add("activo");
        btn.addEventListener("click", () => {
          categoriaActiva = op.id;                       // cambia la sección activa
          dibujarMenu();                                 // actualiza cuál botón está resaltado
          dibujarTienda();                               // vuelve a dibujar los productos
            window.scrollTo({ top: document.querySelector(".hero").offsetHeight - 60, behavior: "smooth" });
        });
        li.appendChild(btn);
        menu.appendChild(li);
        });
    }

    /* =====================================================
    5) DIBUJAR SECCIONES Y PRODUCTOS
       ===================================================== */
    function crearTarjeta(p, icono) {
      // La imagen es opcional: si no hay, usa el emoji de la categoría
        const imagenHTML = p.imagen
        ? `<img src="${limpiar(p.imagen)}" alt="${limpiar(p.nombre)}">`
        : icono;

      // IMPORTANTE: el id del producto va en el id del elemento y en data-id
        return `
        <article class="producto" id="item-${limpiar(p.id)}" data-id="${limpiar(p.id)}">
        <div class="imagen">${imagenHTML}</div>
        <div class="info">
            <span class="marca">${limpiar(p.marca || "")}</span>
            <h3>${limpiar(p.nombre)}</h3>
            <p class="desc">${limpiar(p.descripcion || "")}</p>
            <span class="id-item">ID: ${limpiar(p.id)}</span>
            <div class="pie">
            <span class="precio">${formatoPrecio(p.precio)}</span>
            <button class="btn-agregar" data-id="${limpiar(p.id)}">Agregar</button>
            </div>
        </div>
        </article>`;
    }

    function dibujarTienda() {
        const contenedor = document.getElementById("contenedor-secciones");
        contenedor.innerHTML = "";
        let hayResultados = false;

        CATALOGO.forEach(cat => {
        // Si hay una categoría seleccionada, salta las demás
        if (categoriaActiva !== "todas" && categoriaActiva !== cat.id) return;

        // Filtra por lo que se escribió en el buscador
        const items = cat.items.filter(p =>
            (p.nombre + " " + (p.marca || "") + " " + (p.descripcion || ""))
            .toLowerCase()
            .includes(textoBusqueda.toLowerCase())
        );
        if (items.length === 0) return; // no muestra secciones vacías
        hayResultados = true;

        const seccion = document.createElement("section");
        seccion.className = "seccion";
        seccion.id = "seccion-" + cat.id; // id de la sección, ej: "seccion-trucks"
        seccion.innerHTML = `
        <h2>${limpiar(cat.nombre)}</h2>
        <p class="descripcion-seccion">${limpiar(cat.descripcion)}</p>
        <div class="grid-productos">
            ${items.map(p => crearTarjeta(p, cat.icono)).join("")}
        </div>`;
        contenedor.appendChild(seccion);
    });

    if (!hayResultados) {
        contenedor.innerHTML = `<p class="vacio">No se encontraron productos 😕</p>`;
    }
    }

    /* =====================================================
    6) CARRITO
       ===================================================== */
    function agregarAlCarrito(id) {
        const linea = carrito.find(l => l.id === id);
        if (linea) linea.cantidad++;           // si ya estaba, suma 1
        else carrito.push({ id, cantidad: 1 }); // si no, lo agrega
        dibujarCarrito();
    }

    function quitarDelCarrito(id) {
        const linea = carrito.find(l => l.id === id);
        if (!linea) return;
        linea.cantidad--;
        if (linea.cantidad <= 0) carrito = carrito.filter(l => l.id !== id);
        dibujarCarrito();
    }

    function dibujarCarrito() {
        const lista = document.getElementById("lista-carrito");
        let total = 0, cantidadTotal = 0;

        if (carrito.length === 0) {
            lista.innerHTML = `<p class="vacio">Tu carrito está vacío</p>`;
        } else {
        lista.innerHTML = carrito.map(l => {
            const p = buscarProductoPorId(l.id);
            total += p.precio * l.cantidad;
            cantidadTotal += l.cantidad;
            return `
            <div class="linea-carrito" data-id="${limpiar(l.id)}">
                <div>${limpiar(p.nombre)}<small>${l.cantidad} × ${formatoPrecio(p.precio)}</small></div>
                <button data-quitar="${limpiar(l.id)}">−</button>
            </div>`;
        }).join("");
    }

    document.getElementById("total-carrito").textContent = formatoPrecio(total);
    document.getElementById("contador-carrito").textContent = cantidadTotal;
    }

    /* =====================================================
    7) EVENTOS (clics y escritura)
       ===================================================== */

    // Un solo "oyente" para todos los botones "Agregar" (aunque se redibujen)
    document.getElementById("contenedor-secciones").addEventListener("click", e => {
        const btn = e.target.closest(".btn-agregar");
        if (btn) agregarAlCarrito(btn.dataset.id);
    });

    // Botones "−" dentro del carrito
    document.getElementById("lista-carrito").addEventListener("click", e => {
        const id = e.target.dataset.quitar;
        if (id) quitarDelCarrito(id);
    });

    // Abrir / cerrar el panel del carrito
    const panel = document.getElementById("panel-carrito");
    document.getElementById("btn-abrir-carrito").addEventListener("click", () => panel.classList.add("abierto"));
    document.getElementById("btn-cerrar-carrito").addEventListener("click", () => panel.classList.remove("abierto"));

    // Buscador: redibuja la tienda cada vez que se escribe
    document.getElementById("buscador").addEventListener("input", e => {
        textoBusqueda = e.target.value;
        dibujarTienda();
    });

   // Finalizar compra: Abre el formulario de datos personales
    document.getElementById("btn-comprar").addEventListener("click", () => {
        if (carrito.length === 0) return alert("Tu carrito está vacío.");

        // Crear una ventana modal simple para pedir los datos en pantalla
        let modalExistente = document.getElementById("modal-checkout");
        if (modalExistente) modalExistente.remove();

        const modal = document.createElement("div");
        modal.id = "modal-checkout";
        modal.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:200;";
        
        modal.innerHTML = `
            <div style="background:#17171b;padding:30px;border-radius:14px;border:2px solid #c6ff00;width:100%;max-width:400px;color:#f2f2f2;">
                <h3 style="margin-bottom:15px;text-transform:uppercase;">Datos de Envío y Pago</h3>
                <form id="form-pago" action="procesar_compra.php" method="POST">
                    <label style="display:block;margin-bottom:5px;font-size:0.9rem;">Nombre completo:</label>
                    <input type="text" name="nombre" required style="width:100%;padding:10px;margin-bottom:15px;background:#0d0d0f;border:1px solid #2a2a31;color:#fff;border-radius:8px;">
                    
                    <label style="display:block;margin-bottom:5px;font-size:0.9rem;">Teléfono:</label>
                    <input type="tel" name="telefono" required style="width:100%;padding:10px;margin-bottom:15px;background:#0d0d0f;border:1px solid #2a2a31;color:#fff;border-radius:8px;">
                    
                    <label style="display:block;margin-bottom:5px;font-size:0.9rem;">Correo electrónico:</label>
                    <input type="email" name="correo" required style="width:100%;padding:10px;margin-bottom:20px;background:#0d0d0f;border:1px solid #2a2a31;color:#fff;border-radius:8px;">
                    
                    <!-- Campo oculto para enviar los productos del carrito en formato JSON -->
                    <input type="hidden" name="carrito_json" id="carrito_json">
                    
                    <div style="display:flex;gap:10px;">
                        <button type="submit" style="background:#c6ff00;color:#000;border:none;padding:10px 15px;border-radius:8px;font-weight:bold;cursor:pointer;flex:1;">Confirmar y Pagar</button>
                        <button type="button" id="cerrar-modal" style="background:transparent;color:#9a9aa5;border:1px solid #2a2a31;padding:10px 15px;border-radius:8px;cursor:pointer;">Cancelar</button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);

        // Convertir el carrito actual a texto JSON y meterlo en el input oculto
        document.getElementById("carrito_json").value = JSON.stringify(carrito);

        // Botón para cerrar el modal
        document.getElementById("cerrar-modal").addEventListener("click", () => modal.remove());
    });

    /* =====================================================
    8) INICIO: se ejecuta al cargar la página
       ===================================================== */
    dibujarMenu();
    dibujarTienda();
    dibujarCarrito();