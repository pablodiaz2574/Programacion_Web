# Cevicheria PERLA NEGRA - Proyecto Web

Aplicacion web academica para la Cevicheria Perla Negra, restaurante/cevicheria ubicado en Jr. La Historia 185, Cajamarca, Peru.

## Objetivo

Crear una pagina moderna, responsiva e interactiva para presentar el restaurante, mostrar su carta real, recibir mensajes de contacto y generar pedidos por WhatsApp.

## Tecnologias usadas

- HTML5 semantico
- CSS3 con variables y diseno mobile-first
- Bootstrap 5
- Bootstrap Icons
- JavaScript para manipulacion del DOM
- Node.js
- Express.js
- Archivos JSON para almacenar contactos y pedidos

## Instalacion

Desde la carpeta del proyecto:

```bash
npm install
```

## Ejecucion

```bash
npm start
```

Luego abrir:

```text
http://localhost:3000
```

## Funcionamiento del pedido por WhatsApp

1. El cliente agrega platos desde la carta.
2. El carrito calcula cantidades y total aproximado.
3. El cliente escribe su nombre, direccion o referencia y metodo de pago.
4. JavaScript guarda el pedido enviandolo por `POST /api/pedido`.
5. Se genera un enlace a WhatsApp con el mensaje codificado para el numero `51976642905`.

Formato del mensaje:

```text
Hola, quiero hacer un pedido en Cevicheria Perla Negra:

Pedido:

* 1 Ceviche clasico - S/ 20
* 1 Arroz con mariscos - S/ 30

Total aproximado: S/ 50

Datos del cliente:
Nombre: [nombre]
Direccion o referencia: [direccion]
Metodo de pago: [metodo]
```

## Almacenamiento en JSON

El servidor crea automaticamente la carpeta `data` si no existe.

- Los contactos se guardan en `data/contactos.json`.
- Los pedidos se guardan en `data/pedidos.json`.
- Cada registro incluye fecha y hora en formato ISO.

## Rutas del servidor

- `GET /`: muestra la pagina principal.
- `POST /api/contacto`: guarda mensajes del formulario de contacto.
- `POST /api/pedido`: guarda pedidos enviados desde el carrito.

## Funcionalidades interactivas

- Navbar responsive con Bootstrap.
- Scroll suave entre secciones.
- Animaciones al hacer scroll.
- Filtro de platos por categoria.
- Buscador de platos por nombre o descripcion.
- Tarjetas de platos con imagen y efecto flip al hacer click.
- Carrito de pedido con cantidades.
- Modal de pedido.
- Generacion automatica de mensaje para WhatsApp.
- Validacion completa del formulario de contacto.
- Boton flotante de WhatsApp.
- Carrusel de reseñas.
- Cambio visual del navbar al hacer scroll.

## Imagenes reales de platos

Las imagenes del menu entregado estan guardadas en:

```text
public/img/platos/menu-real/
```

La carta usa 25 imagenes reales del ZIP del menu. Los platos que no tenian imagen en el material entregado fueron retirados de la pagina para mantener coherencia con la carta real.

Cada tarjeta muestra la foto al frente. Al hacer click en la imagen, la tarjeta gira y muestra descripcion, precio y boton para agregar al pedido.

Platos retirados por no tener imagen en el ZIP entregado:

- `Chaufa de mariscos`
- `Tacu tacu con mariscos`
- `Duo crocante`
- `Trio Perla Negra`
- `Sudado de pescado`
- `Chilcano de pescado`
- `Agua mineral`

## Estructura

```text
perla-negra-web/
├── package.json
├── app.js
├── data/
│   ├── contactos.json
│   └── pedidos.json
├── public/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   ├── img/
│   │   ├── logo-perla-negra.jpg
│   │   └── platos/
│   └── assets/
└── README.md
```

## Notas para sustentacion

El proyecto separa responsabilidades:

- `index.html` contiene la estructura semantica.
- `styles.css` contiene el diseno visual y responsivo.
- `main.js` contiene filtros, busqueda, carrito, validaciones y consumo de rutas POST.
- `app.js` contiene el servidor Express y el guardado en JSON.

Las funciones principales estan comentadas para explicar facilmente la logica durante la exposicion.
