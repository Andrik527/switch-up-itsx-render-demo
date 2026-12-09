# Demo web para Render

La demo publicada ejecuta la exportación Web real de Godot 4.7.2. Los archivos index.html, demo.css y demo.js forman la interfaz del navegador; index.js, index.wasm e index.pck son el motor y el juego exportados. No es una recreación ni una versión reducida de las mecánicas.

## Publicar con Render

1. Sube este proyecto a un repositorio Git que Render pueda leer. Incluye build/iphone_demo completo; en particular index.pck e index.wasm.
2. En Render elige New + → Blueprint y conecta ese repositorio. Render detectará render.yaml.
3. Confirma la creación del Static Site switch-up-itsx-demo y espera a que termine la publicación.
4. Abre la dirección HTTPS de Render. El primer arranque puede tardar porque el paquete del juego pesa alrededor de 170 MB.

También puedes crear un Static Site manualmente con la raíz del repositorio, el comando de build echo "Godot web export is already included" y el directorio publicado build/iphone_demo.

## Controles

A/D o flechas para moverse, Espacio para saltar, E para interactuar, 1/2/3 o Q para cambiar de personaje, Shift para correr y Esc para pausar. En móvil, los niveles muestran los controles táctiles del juego. El botón de la cabecera activa pantalla completa.

La partida se guarda localmente en el navegador del dispositivo. Esta publicación web no genera una app iOS nativa.
