---
layout: default
---
# Diferencias entre funciones
{: #feature-differences}

Esta página resume las principales diferencias entre TinyCAD web y la versión de escritorio.

<div class="comparison-legend" aria-label="Feature status legend">
	<span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Compatible</span>
	<span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parcial</span>
	<span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No disponible</span>
</div>

<div class="comparison-table-wrap">
	<table class="comparison-table">
		<colgroup>
			<col class="comparison-col-feature" />
			<col class="comparison-col-browser" />
			<col class="comparison-col-app" />
			<col class="comparison-col-v3" />
			<col class="comparison-col-notes" />
		</colgroup>
		<caption>Comparación de funciones entre TinyCAD en el navegador, la aplicación de escritorio y TinyCAD v3.</caption>
		<thead>
			<tr>
				<th scope="col">Función</th>
				<th scope="col">TinyCAD (navegador)</th>
				<th scope="col">TinyCAD (aplicación)</th>
				<th scope="col">TinyCAD v3</th>
				<th scope="col">Notas</th>
			</tr>
		</thead>
		<tbody>
			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Edición básica y bibliotecas</th>
			</tr>
			<tr>
				<th scope="row">Edición de símbolos, bibliotecas y circuitos asistida por IA</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Solo en la aplicación de escritorio; el asistente de IA (chatbot) no está disponible en la versión para navegador. Conecta un proveedor de IA mediante Chat, con una clave de API, una cuenta de ChatGPT que cumpla los requisitos o Ollama local. Consulta <a href="../AI-Assistant/">Configuración y prompts del asistente de IA</a>.</td>
			</tr>
			<tr>
				<th scope="row">Abrir/guardar archivos TinyCAD <code>.dsn</code> archivos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td>TinyCAD web busca ofrecer compatibilidad total de formato de archivo con la versión de escritorio.</td>
			</tr>
			<tr>
				<th scope="row">Abrir/guardar archivos TinyCAD comprimidos <code>.dzn</code> archivos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Archivos de dibujo basados en ZIP que contienen la configuración de simulación y resultados opcionales. Consulta <a href="../Simulation/#dzn-simulation-drawings">archivos de simulación</a>.</td>
			</tr>
			<tr>
				<th scope="row">Carpetas de proyecto, panel Archivos y pestañas de archivos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>En el navegador, esto requiere almacenamiento en la nube (Google Drive, Microsoft OneDrive o Dropbox). Elige una carpeta directamente en Mi unidad o dentro de la carpeta de la aplicación de TinyCAD en OneDrive o Dropbox. La versión de escritorio y Workspace pueden abrir una carpeta local. Arrastra archivos locales al panel Archivos para copiarlos al proyecto. Consulta <a href="../Projects/">Proyectos</a>.</td>
			</tr>
			<tr>
				<th scope="row">Bibliotecas personalizadas específicas del proyecto</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>En el navegador, esto requiere almacenamiento en la nube (Google Drive, Microsoft OneDrive o Dropbox). El modo Proyecto recuerda una lista de bibliotecas personalizadas para cada carpeta. Todas las ediciones también admiten bibliotecas personalizadas normales.</td>
			</tr>
			<tr>
				<th scope="row">Control de código fuente Git integrado</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Disponible en el modo Proyecto con Git instalado. Consulta <a href="../Project-Source-Control/">Control de código fuente del proyecto</a>.</td>
			</tr>
			<tr>
				<th scope="row">Formato Markdown en cuadros de texto</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Las versiones anteriores usan texto sin formato. Consulta <a href="../Text/#markdown-text-boxes">Cuadros de texto Markdown</a>.</td>
			</tr>
			<tr>
				<th scope="row">Compatibilidad con idiomas de la interfaz</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Consulta <a href="../Language-translation/">Traducción de idiomas</a>.</td>
			</tr>
			<tr>
				<th scope="row">Abrir/editar bibliotecas TinyCAD <code>.tclib</code> archivos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td>Consulta <a href="../Custom-symbol-libraries/">bibliotecas personalizadas</a>.</td>
			</tr>
			<tr>
				<th scope="row">Bibliotecas de equipos/modelos incluidas y explorador de ejemplos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Consulta <a href="../Bundled-Libraries/">bibliotecas incluidas</a> y <a href="../Bundled-Examples/">ejemplos</a>.</td>
			</tr>
			<tr>
				<th scope="row">Importar símbolos de TinyCAD.net</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Búsqueda integrada</span><span class="feature-detail-copy">Busca en la aplicación web. También puedes copiar y pegar.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Búsqueda integrada</span><span class="feature-detail-copy">Busca en la aplicación de escritorio. También puedes copiar y pegar.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Búsqueda en línea</span><span class="feature-detail-copy">Busca en TinyCAD.net y luego copia y pega en la versión de escritorio.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Importar símbolos de KiCad</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Dibujos de varias hojas</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Etiquetas</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Buses</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Formas y anotaciones</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Buscar en el dibujo</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Comprobación de reglas de diseño</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td>Usa <a href="../Design-Rules-Check/">Herramientas → Comprobar reglas de diseño</a> en la versión de escritorio. En TinyCAD Web, <a href="../Netlist-Editor/">inspecciona la lista de redes</a>.</td>
			</tr>
			<tr>
				<th scope="row">Generar lista de redes</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Establecer el estilo de varios elementos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>La aplicación web permite seleccionar varios elementos de anotación y aplicarles un estilo y un relleno comunes.</td>
			</tr>
			<tr>
				<th scope="row">Colocación automática de uniones</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Deshacer/Rehacer</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Salida e integración</th>
			</tr>
			<tr>
				<th scope="row">Impresión</th>
				<td><div class="feature-detail"><span class="feature-detail-title">Exportar a PDF</span><span class="feature-detail-copy">Imprime desde el navegador o cualquier visor de PDF.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Impresión directa</span><span class="feature-detail-copy">Usa el controlador de impresora del sistema operativo.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Impresión directa</span><span class="feature-detail-copy">Usa el controlador de impresora del sistema operativo.</span></div></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Exportar a imagen</th>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Salida vectorial para navegadores y herramientas de diseño modernas.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">SVG</span><span class="feature-detail-copy">Salida vectorial para navegadores y herramientas de diseño modernas.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">PNG</span><span class="feature-detail-copy">Formato de exportación de mapa de bits.</span></div></td>
				<td>Hay convertidores gratuitos de SVG a PNG disponibles en línea.</td>
			</tr>
			<tr>
				<th scope="row">Exportar a PDF</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parcial</span></td>
				<td>Usa Imprimir a PDF en TinyCAD v3.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Funciones avanzadas</th>
			</tr>
			<tr>
				<th scope="row">Simulación SPICE analógica integrada</th>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></span><span class="feature-detail-copy">ngspice de WebAssembly</span></div></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></span><span class="feature-detail-copy">ngspice nativo</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td><a href="../Simulation/">Hojas de simulación, gráficos, mediciones y exploración</a>.</td>
			</tr>
			<tr>
				<th scope="row">Simulación XSPICE basada en eventos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span><sup><a href="#xspice-browser-note">1</a></sup></td>
				<td><div class="feature-detail"><span><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></span><span class="feature-detail-copy">Modelos de código incluidos</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Ventanas emergentes de instrumentos virtuales</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Salida de archivos de simulación SPICE</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Salida de archivos VHDL</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td>Guarda en un destino elegido en la versión de escritorio o en un proveedor de nube conectado. La edición que explora archivos locales descarga la salida. Consulta <a href="../VHDL-output/">Salida VHDL</a>.</td>
			</tr>
			<tr>
				<th scope="row">Dibujos jerárquicos de varios archivos</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td>En el navegador, esto requiere almacenamiento en la nube (Google Drive, Microsoft OneDrive o Dropbox). Usa <a href="../Hierarchical-Designs/">el modo Proyecto</a> en v4. En v3, usa <a href="/v3/Using-multiple-sheet-schematics/#using-hierarchical-designs">los comandos de jerarquía heredados</a>.</td>
			</tr>
			<tr>
				<th scope="row">Panel Jerarquía y selector de archivos de diseños secundarios</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>En el navegador, esto requiere almacenamiento en la nube (Google Drive, Microsoft OneDrive o Dropbox). Explora, busca y coloca dibujos vinculados en el modo Proyecto.</td>
			</tr>
			<tr>
				<th scope="row">Proyecto de amplificador estéreo incluido</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>En el navegador, esto requiere almacenamiento en la nube (Google Drive, Microsoft OneDrive o Dropbox). El ejemplo copia tres dibujos vinculados en una nueva carpeta de proyecto. Consulta <a href="../Bundled-Examples/#stereo-transistor-headphone-amplifier-project">Ejemplos incluidos</a>.</td>
			</tr>

			<tr class="comparison-table-section">
				<th scope="rowgroup" colspan="5">Plataforma e instalación</th>
			</tr>
			<tr>
				<th scope="row">Compatibilidad con Windows</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completa</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Aplicación nativa</span><span class="feature-detail-copy">La instalación de escritorio es compatible con Windows.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completa</span></td>
				<td>Método de instalación recomendado en Windows: <a href="https://apps.microsoft.com/detail/9NZQ1M56NM3V">Microsoft Store</a>.</td>
			</tr>
			<tr>
				<th scope="row">Compatibilidad con Mac</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completa</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Aplicación nativa</span><span class="feature-detail-copy">Disponible en el App Store para macOS.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parcial</span></td>
				<td>TinyCAD v3 depende de la compatibilidad de Wine en macOS.</td>
			</tr>
			<tr>
				<th scope="row">Compatibilidad con Linux</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Completa</span></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Instalación de escritorio</span><span class="feature-detail-copy">Disponible en Snap Store o mediante un paquete .dep.</span></div></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parcial</span></td>
				<td>TinyCAD v3 depende de la compatibilidad de Wine en Linux.</td>
			</tr>
			<tr>
				<th scope="row">Compatibilidad con Chrome OS</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--yes"><span aria-hidden="true">&#10003;</span> Sí</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td></td>
			</tr>
			<tr>
				<th scope="row">Compatibilidad con teléfonos/tabletas</th>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--partial"><span aria-hidden="true">!</span> Parcial</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td class="feature-status-cell"><span class="feature-pill feature-pill--no"><span aria-hidden="true">&#10005;</span> No</span></td>
				<td>Es posible usar el navegador, pero se necesita un ratón o un lápiz para trabajar cómodamente.</td>
			</tr>
			<tr>
				<th scope="row">Requiere instalación</th>
				<td><div class="feature-detail"><span class="feature-detail-title">No</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Sí</span><span class="feature-detail-copy">Tiendas de aplicaciones y paquetes de instalación.</span></div></td>
				<td><div class="feature-detail"><span class="feature-detail-title">Sí</span><span class="feature-detail-copy">Se requiere un paquete de instalación.</span></div></td>
				<td></td>
			</tr>
		</tbody>
	</table>
</div>

<p id="xspice-browser-note"><sup>1</sup> Las versiones para navegador pueden abrir dibujos que contengan resultados XSPICE guardados previamente para verlos. Para ejecutar XSPICE se necesita TinyCAD Desktop.</p>
