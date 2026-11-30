# Radio del Bosque — Entrega

## Reproductor Kick reducido y responsive
- El reproductor embebido de Kick usa una relación 16:9.
- El contenedor tiene un ancho máximo de 1280 px y una altura máxima de 720 px en escritorio.
- El reproductor ocupa el ancho disponible sin desbordar el contenedor.
- En pantallas pequeñas, el reproductor reduce sus dimensiones proporcionalmente.
- El iframe conserva el canal `radiodelbosquelp`, permite pantalla completa y tiene un título accesible.

## Integración del sitio
- Se conserva la navegación y la estructura existente de Radio del Bosque.
- La radio HTML5, sus controles y los mensajes de reconexión permanecen disponibles.
- Se sirven las rutas principales mediante Preview y un servidor estático compatible.

## Decoración navideña basada en la referencia enviada
- La decoración navideña de `home.html` y `radio-site.html` usa las ramas de pino, luces cálidas, adornos y piñas de la imagen enviada por el usuario.
- Se eliminó la guirnalda genérica dibujada con CSS, incluyendo sus pseudo-elementos, luces simuladas y animación.
- Los assets decorativos finales se guardan en la carpeta `images` del proyecto y mantienen un comportamiento responsive en las esquinas de la página.
