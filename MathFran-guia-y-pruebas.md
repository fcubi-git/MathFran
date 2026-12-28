# MathFran 1.9.0 · Guía rápida

La aplicación completa está en **index.html**. Solo necesitas ese archivo y conexión a Internet. Ábrelo en un navegador moderno o sírvelo desde un alojamiento web estático. Para compartir enlaces con otras personas, elige una dirección web que ellas puedan abrir.

## Idioma, tema y lectura

El selector **ES/EN** cambia el idioma. El círculo junto al idioma permite elegir el tema. En el pie, **Ir a** abre el índice y la versión abre Acerca de. Puedes elegir español o inglés y usar el tema claro, oscuro o del sistema. El navegador guarda estas preferencias aparte del cuaderno. Las plantillas intactas siguen el idioma de la interfaz. Si ya las has editado, se conserva tu contenido. La lupa abre y cierra el Inspector, que arranca cerrado. Pulsa una variable o función para ir a su bloque.

Arrastra desde cualquier zona libre de la barra izquierda. En los bloques plegados queda espacio bajo el triángulo. Los seis puntos aparecen al pasar el ratón por la barra y permanecen visibles en pantallas táctiles. Debajo del ordinal, pulsa la referencia para seleccionarla. **Ctrl + C** copia solo el identificador. Escribe para sustituirlo y pulsa **Enter** o sal del campo para confirmar. **Esc** cancela. Cada referencia debe ser única y sin espacios. Se admiten emojis y se distinguen mayúsculas y minúsculas. Al cambiar una referencia se actualizan sus llamadas, por ejemplo `{{ref("Motor")}}`. Al importar un cuaderno antiguo se convierten las llamadas a alias en llamadas al identificador correspondiente. Texto usa verde, cálculo azul y JavaScript violeta. El resultado aparece debajo de la expresión, en cursiva y alineado a la derecha. Para cambiar el título, edita la línea que empieza por `# ` en el primer bloque Markdown. Al importar un cuaderno anterior, MathFran convierte su título en un encabezado.

## Barra de cálculo

Al editar un cálculo, selecciona una expresión y pulsa **√x**, **x²**, **xⁿ** o **1/x**. Por ejemplo, **√x** transforma `a+b` en `sqrt(a+b)`. **π** inserta la constante `pi` y **i** la unidad imaginaria. Pulsa **▦** para elegir filas y columnas e introducir los valores de una matriz. Los huecos se rellenan con ceros. Para invertir una matriz, busca `inv` en **ƒx Funciones**. Con **Ctrl + Z** puedes deshacer la inserción.

Pulsa **ƒx Funciones** encima del cálculo activo. Busca por nombre o filtra por categoría. En **MathFran** encontrarás la integración, las sumas acumuladas, las gráficas y los métodos de resolución. Elige **Insertar función** para completar los argumentos o **Insertar ejemplo** para probar un cálculo. Las fichas originales de math.js están en inglés.

## Seguir escribiendo

Al pasar el puntero por el borde inferior de un bloque aparece **+ Nueva línea**. Púlsalo para escribir al final. Si ya hay una línea vacía, el cursor se sitúa en ella. El cursor es una barra fija con una marca superior. Los paréntesis, corchetes y llaves emparejados se resaltan en amarillo.

`_` recupera el último valor mostrado por un cálculo, incluso en otro bloque. Los errores, las líneas terminadas en `;`, las gráficas, el texto y las definiciones de funciones conservan el valor anterior. El ejemplo de resistencias usa `1/R1 + 1/R2` y después `Rp = 1/_` para obtener la resistencia equivalente.

## Primer cálculo

En **Archivo → Nuevo cuaderno**, elige una hoja vacía para escribir directamente en el primer cálculo. Si eliges el tutorial, puedes seguir estos pasos.

1. En la bienvenida, cambia `alto` de 3.5 a 4. El área pasa de 8.75 a 10, tanto en el cálculo como en el texto.
2. En un bloque de cálculo, prueba `a = 3;` y debajo `b = 2*a + 1`. El punto y coma oculta la salida de la primera línea. El resultado de la segunda es 7. Usa `round(b/3, 2)` si quieres redondear explícitamente.
3. En un bloque de texto posterior, escribe `El resultado es **{{b}}**.` El botón **{{ }}** envuelve la selección. Usa **ref** para insertar una referencia permanente que cambia de número al mover el bloque. **LaTeX** muestra una vista previa y acepta valores como `$m = {{b}}$`.
4. En otro cálculo escribe `mf.plot(b*x, x)` o pulsa **Insertar gráfica**. La última `x` indica qué variable recorre el intervalo. El botón **Ayuda** abre la referencia de funciones con fragmentos copiables y enlaces de consulta.

Los bloques se evalúan en orden. Pulsa el triángulo de la esquina superior izquierda para plegar o desplegar el bloque. También puedes pulsar la primera línea o los puntos suspensivos para desplegarlo. Solo con el bloque abierto aparecen la impresora y la papelera en la parte inferior del lateral. La impresora del lateral izquierdo permite excluirlo del PDF o volver a incluirlo. Los bloques incluidos se imprimen completos aunque estén minimizados.

Inserta bloques desde el espacio entre ellos. Para duplicar el bloque activo pulsa **Ctrl + D** o arrástralo con **Ctrl**. La copia recibe una referencia nueva. La papelera pide confirmación si hay contenido. **Ctrl + Z** deshace el borrado.

## Salto de página

Pulsa **+ Insertar → Salto de página** entre dos bloques. Arrastra la línea discontinua para moverla. Usa la papelera para eliminarla. Al imprimir, el siguiente bloque incluido comienza en una página nueva. Los saltos consecutivos se combinan y los de los extremos no crean hojas vacías. No cambian los ordinales ni los cálculos.

## Guardado y privacidad

- Si otra pestaña guarda el mismo borrador, pulsa **Resolver** en el pie. Descarga el JSON antes de recargar o de conservar la pestaña actual. Esta decisión afecta al borrador compartido por las pestañas de este navegador.
- Si había un borrador al crear o importar un documento, usa **Archivo → Descargar borrador anterior** para recuperarlo. Se mantiene una sola copia anterior.
- El borrador local distingue el JavaScript en edición de la última versión aplicada. El JSON y los enlaces contienen el texto editado. Si hay cambios pendientes, revisa el aviso antes de compartir.

- El inicio, sin fragmento de URL, guarda el borrador local al dejar de escribir durante 400 ms. La persistencia al abrir un archivo local depende del navegador. **Archivo → Guardar JSON** crea una copia completa que puedes volver a abrir.
- Los enlaces compartidos y el acceso directo a la bienvenida recuperan su contenido original al recargar. Usa **Archivo → Guardar JSON** para conservar los cambios.
- **Compartir** crea una copia comprimida en el enlace sin cambiar la dirección de trabajo. Por encima de 2.500 caracteres, el enlace podría fallar en aplicaciones como WhatsApp. Con `file://`, usa JSON. La información del enlace no está cifrada.
- El JSON, los enlaces y la copia del cuaderno para IA incluyen los bloques contraídos y JavaScript. **IA** abre el diálogo de asistencia solo cuando pulsas el botón. Coloca el chat en otra ventana junto a MathFran. Copia y pega las instrucciones en un chat nuevo. Después copia y pega el JSON y añade tu petición. En la misma conversación puedes copiar directamente el JSON actualizado. MathFran no envía datos a la IA.
- El botón **Imprimir / PDF** prepara A4 vertical u horizontal. Los bloques de texto, cálculo y JavaScript se enmarcan y muestran su ordinal y su referencia en el margen derecho. Si el bloque continúa en otra página, se repiten el marco y la identificación. Elige «Guardar como PDF» en el navegador. Comprueba los márgenes de 15 mm, la escala y los encabezados. Si el navegador integrado no abre el diálogo, pulsa **Descargar copia A4** y abre el archivo HTML en Chrome para imprimirlo. Es una copia estática con los resultados y las gráficas. Las fórmulas de KaTeX cargan sus estilos y fuentes por Internet. Conserva el JSON para seguir editando.

## JavaScript y teclado

Un bloque JS puede contener `function twice(x) { return 2*x; } return { twice };`. Escribe `twice(4)` en un cálculo posterior. Al fallar una edición, puedes seguir escribiendo o volver a la versión aplicada. Deshacer recupera el texto descartado. Si el código se aplica correctamente pero una llamada falla, el error aparece en el bloque que realiza la llamada.

**Revisa el código antes de confiar en él.** Lo que escribas o pegues en el editor se considera propio. El Worker permite detener cálculos, aunque JavaScript conserva acceso a la red y a otras API. Puedes revocar las autorizaciones pulsando **MathFran 1.9.0** en el pie. Allí figuran math.js, Marked, DOMPurify, CodeMirror, KaTeX y Plotly.js con versiones y licencias.

| Atajo | Acción |
|---|---|
| Shift + Enter | Terminar el bloque y avanzar |
| Ctrl + Enter | Aplicar JavaScript sin avanzar |
| Ctrl + Z | Deshacer |
| Ctrl + Y o Ctrl + Shift + Z | Rehacer |
| Ctrl + S | Guardar JSON |
| Ctrl + P | Preparar impresión o PDF |
| Ctrl + G | Buscar un bloque |

En macOS se puede usar Cmd en lugar de Ctrl cuando el navegador lo permita.

## Comprobaciones de cálculo

Si falla `a = datoAusente + 1`, el valor anterior de `a` queda invalidado. Las líneas que lo usan y las interpolaciones muestran un error hasta que lo corrijas o definas de nuevo. Los cálculos independientes siguen funcionando. Pulsa el contador de errores del pie para recorrer los bloques afectados.

Prueba esta integral de una onda periódica en un bloque de cálculo.

```text
f(x) = sin(32*pi*x)^2;   // Dieciséis ciclos del seno
mf.integral(f, 0, 1)     // Valor medio del cuadrado, 0.5
```

MathFran usa Gauss–Kronrod adaptativo. El cuarto argumento opcional define el objetivo de error absoluto. Si la función tiene cambios bruscos, divide el dominio. Para resultados críticos contrasta el cálculo con una solución conocida o con otro método.

Las comprobaciones reproducibles y sus requisitos se describen en [README.md](README.md).

## Matrices en Markdown

Usa `{{mf.table(A)}}` para mostrar todas las filas de una matriz o `{{mf.table(A, ["X","Y"])}}` para indicar los encabezados de dos columnas. Los diccionarios de vectores siguen funcionando.

Usa `{{mf.latex(A)}}` para componer una matriz con KaTeX. Dentro de una ecuación puedes escribir `$$ A^{-1} = {{mf.latex(inv(A))}} $$`. Los vectores unidimensionales se muestran en columna. Una matriz de una fila conserva su orientación. La interpolación habitual `{{A}}` mantiene su formato de texto.

## Formato de ingeniería

En «Bienvenido a MathFran», el último ejercicio calcula la capacidad de compensación de un motor monofásico. Usa `mf.format(C,{exp:-6,dec:3})` para tres decimales o `mf.format(C,{exp:-6,sig:3})` para tres cifras significativas. El exponente predeterminado es 0. En Markdown, `{{mf.latex(C,{exp:-6,dec:3,showExp:false})}}` permite añadir la unidad µF sin repetir el factor de escala. El resultado formateado es texto. Conserva C para operaciones posteriores.
