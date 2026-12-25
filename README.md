# Filamentos 3D · v4.0 Beta

Actualización de la v3.1 Alfa para la misma dirección de GitHub Pages. Incluye la aplicación completa en español, alemán e inglés.

## Actualización

1. En la aplicación actual, guarda una copia JSON desde **Copia de seguridad** antes de actualizar y publica cualquier cambio pendiente del dispositivo Master.
2. Descomprime el ZIP. Sube **el contenido de la carpeta** a la misma ubicación donde está el archivo `index.html` actual, incluida la carpeta `assets`. Conserva tu configuración de Firebase si la modificaste después de la v3.1 Alfa. No hace falta cambiar las reglas de Firebase.
3. Abre la dirección habitual con conexión. Si aún aparece la versión anterior, cierra las pestañas de la aplicación y vuelve a abrirla. Confirma que se lee **v4.0 Beta** en cada dispositivo antes de publicar cambios. Los clientes anteriores desconocen el historial de piezas.
4. El inventario se lee de la misma base local. Las impresoras empiezan vacías y el historial de piezas se llena con tus propias impresiones.

## Cargar filamentos

En **Inventario**, el código de color del fabricante admite letras, números y ceros iniciales. Puedes elegir un código guardado o escribir uno. El color visual se configura por separado. Las fichas con códigos distintos permanecen separadas.

Abre **Filamentos en uso** y selecciona la impresora. Cada una conserva sus propias posiciones.

| Impresora | Distribución |
| --- | --- |
| P3C | 2, 4 y 6 arriba. 1, 3, 5 y 7 abajo. |
| H3C | 2, 4, 6 y 8 arriba. 1, 3, 5, 7 y 9 abajo. |
| X2D | Cuatro posiciones en línea en el AMS 2 Pro. |
| A1 | Cuatro posiciones en el AMS Lite. |

Toca una posición para filtrar por fabricante, material y código. Elige un filamento del inventario o usa **Vaciar posición** para retirarlo de esa impresora. El total que aparece arriba es el peso restante acumulado de todas las bobinas de esa ficha. Solo se modifica desde Inventario.

Pulsa **+** en una posición cargada para seleccionar datos disponibles de su ficha, añadir una nota o indicar un código específico para esa posición. Se propondrán en las próximas piezas mientras se conserve esa carga.

## Guardar y repetir una pieza

1. Con la impresora seleccionada, pulsa **Registrar pieza**. Ponle un nombre y revisa la fecha. Puedes adjuntar una foto desde la galería o tomarla con la cámara si tu dispositivo lo permite.
2. Marca las posiciones usadas. Los gramos son opcionales y admiten coma o punto decimal. **+** permite ajustar el código, los datos adicionales y las notas para esta impresión.
3. Pulsa **Guardar pieza**. Si repetiste el mismo filamento y código en varias posiciones, la ficha agrupa los gramos y muestra los números de posición. Cuando falten pesos verás la suma parcial de los anotados. El registro no descuenta material.
4. En **Piezas**, abre la ficha y pulsa **Exportar historial de pieza** y después **Descargar PNG**. La imagen incluye la foto cuando la hay, los materiales, las posiciones y los detalles seleccionados. Si cambias el inventario más adelante, las fichas anteriores conservan la información original.

## Guardado y sincronización

El modo **Master** permite modificar el inventario, las impresoras y las piezas. **Solo visualización** permite consultar y exportar las piezas, cambiar de impresora y ajustar la vista del inventario, incluido el número de columnas.

Las fotografías de las piezas se comprimen en el dispositivo y se guardan en la misma cuenta que el inventario. Para compartir las cargas y las piezas entre dispositivos, usa **Guardar en la nube** desde Inventario y **Actualizar desde la nube** en el otro dispositivo. El estado al pie de las nuevas páginas te devuelve a los controles de sincronización.

El JSON de esta versión incluye cargas, fotos y piezas. Al importar un JSON anterior se conservan las piezas locales y las cargas que sigan vinculadas a fichas del inventario restaurado. La exportación PNG sirve para consultar la pieza fuera de la aplicación. Para restaurar datos utiliza el JSON.


## Diagnóstico

El botón ⚠ abre el historial de errores del dispositivo y permite descargarlo como JSON. Este registro se mantiene separado del inventario y de las piezas. La sincronización conserva la cuenta y el historial de copias de Firebase de la versión anterior.
