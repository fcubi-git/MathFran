# MathFran 1.9.0

Un cuaderno de cálculo técnico para el navegador. Escribe una operación, comprueba el resultado y sigue calculando en la línea siguiente. Combina la sencillez de [Math Notepad](https://mathnotepad.com/) con los bloques de [Jupyter](https://jupyter.org/).

[Guía de uso](MathFran-guia-y-pruebas.md) · [Instrucciones para IA](SKILL.md) · [English AI guide](en/SKILL.md) · [English quick start](#english-quick-start)

## Primer cálculo

Abre `index.html` con conexión a Internet o sirve ese único archivo desde un alojamiento estático. Elige **Archivo → Nuevo cuaderno → Cuaderno vacío** y escribe en el bloque activo.

```text
R1 = 2.5; R2 = 3;   // Resistencias en ohmios
1/R1 + 1/R2         // Suma de conductancias
Rp = 1/_            // Resistencia equivalente
```

Cambia R1 y comprueba el resultado. El punto y coma oculta una salida y el guion bajo recupera el último valor mostrado. Si añades un bloque de texto, escribe `La resistencia es {{round(Rp, 3)}} Ω.`

- **ƒx Funciones** busca e inserta funciones y ejemplos. **Ayuda** documenta los usos de MathFran en cálculos y Markdown.
- **Shift + Enter** avanza. **Ctrl + Enter** aplica JavaScript. **Ctrl + G** busca un bloque. **Ctrl + Z** deshace.
- **Archivo → Nuevo cuaderno** también ofrece el tutorial y cinco ejercicios de electrotecnia. Guarda tu trabajo con **Ctrl + S** antes de cambiar de hoja.

## Datos y seguridad

El inicio guarda un borrador local en el navegador. Si otra pestaña lo modifica, pulsa **Resolver** en el pie. Guarda una copia JSON de tu pestaña antes de decidir. Al crear o importar un cuaderno se conserva una copia del borrador anterior cuando existe. El almacenamiento local depende del navegador y puede borrarse.

Los enlaces y los ejemplos abiertos mediante fragmentos vuelven al original al recargar. Descarga el JSON para conservar cambios. Los enlaces compartidos requieren una URL web accesible al destinatario. El contenido comprimido incluye todo el cuaderno y no está cifrado.

El cálculo se realiza en el navegador. Las seis bibliotecas externas se cargan desde jsDelivr. No pegues ni autorices JavaScript sin revisarlo. El Worker permite detener cálculos y conserva acceso a la red. El botón **IA** permite copiar instrucciones o el documento para un asistente externo. Tú decides qué compartes.

## English quick start

Open `index.html` in a modern browser with Internet access, or serve it over HTTP(S). Select **EN**. Choose **File → New notebook** for a blank calculation, the tutorial or advanced examples. Type `2+3` and press **Enter** to continue. Use **Shift + Enter** to advance and **Ctrl + S** to download JSON.

The local draft belongs to this browser. If another tab changes it, choose **Resolve** and download a copy before choosing a version. Shared links reset on reload. Links contain the entire notebook, including JavaScript. Review external code before running it. Numerical integration uses adaptive Gauss–Kronrod quadrature. Check critical results independently.

## Desarrollo y comprobaciones

La aplicación funciona sin compilación. Para publicar con GitHub Pages basta con servir `index.html` desde la raíz seleccionada. No subas borradores personales.

El HTML contiene las plantillas y genera las instrucciones de IA. Tras editarlas, ejecuta `node tools/sync.cjs` para regenerar los cuatro ejemplos JSON y los dos archivos SKILL.md. Estas utilidades son opcionales y se ejecutan desde la raíz.

| Comando | Comprobación |
|---|---|
| `node tests/i18n.cjs` | Comprueba claves duplicadas, ausentes o sin usar y traducciones vacías en la interfaz y el Worker |
| `node tools/sync.cjs --check` | Plantillas, instrucciones ES/EN y aviso MIT |
| `node tests/engine.cjs` | Motor con la versión de math.js fijada en el HTML. Requiere Node 20 o posterior y acceso al CDN. Admite la ruta local al mismo archivo math.js como argumento |
| `python tests/browser.py` | Chromium con Playwright para Python. Comprueba el servidor local y la apertura directa. Para entornos que bloqueen archivos locales se puede definir HTTP_ONLY=1 |

Antes de publicar, comprueba también la impresión A4 en el navegador de destino y las gráficas en pantalla táctil. Verifica los cálculos críticos con un método independiente. La tolerancia de una integral es un objetivo de error estimado.

## Licencia

[MIT](LICENSE) para el código propio. math.js, CodeMirror, Marked, DOMPurify, KaTeX y Plotly.js mantienen sus licencias respectivas. Pulsa la versión en el pie para consultar los detalles.
