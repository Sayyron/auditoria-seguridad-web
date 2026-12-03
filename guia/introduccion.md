# Introducción a la auditoría web

Una **auditoría de seguridad web** es un análisis sistemático de una aplicación para identificar vulnerabilidades antes de que las explote un atacante.

::: warning Aviso legal
Audita **solo** sistemas propios o con autorización escrita. Atacar sistemas ajenos es delito. Para practicar, usa laboratorios locales como DVWA o OWASP Juice Shop.
:::

## Fases de una auditoría

1. **Alcance y autorización**: qué se audita y qué está permitido.
2. **Reconocimiento**: información pública, DNS, tecnologías.
3. **Escaneo y enumeración**: puertos, servicios, rutas (ver [Nmap](/herramientas/nmap)).
4. **Análisis de vulnerabilidades**: pruebas manuales y automáticas.
5. **Explotación controlada**: demostrar el impacto sin causar daño.
6. **Informe**: hallazgos, riesgo y recomendaciones.

<div class="dos-columnas">
<div>

![Esquema OWASP Top 10](/capturas/owasp-top10.png)

</div>
<div>

### Por qué importa

Un solo fallo de validación de entradas puede exponer toda una base de datos. La auditoría permite priorizar los riesgos por **probabilidad e impacto** y corregirlos con criterio.

Esta guía sigue la referencia de **OWASP**, un estándar abierto reconocido en la industria.

</div>
</div>
