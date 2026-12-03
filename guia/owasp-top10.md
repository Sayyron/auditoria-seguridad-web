# OWASP Top 10

Lista publicada por la fundación OWASP con los riesgos más críticos. Esta es la edición **2021**; consulta [owasp.org](https://owasp.org/Top10/) por si hay una más reciente.

| Código | Categoría | Ejemplo |
|--------|-----------|---------|
| A01 | Broken Access Control | Acceder a `/admin` sin ser administrador |
| A02 | Cryptographic Failures | Contraseñas sin cifrar o HTTP sin TLS |
| A03 | Injection | SQLi, XSS, inyección de comandos |
| A04 | Insecure Design | Falta de límites en recuperación de contraseña |
| A05 | Security Misconfiguration | Credenciales por defecto, listados de directorios |
| A06 | Vulnerable Components | Librerías o CMS desactualizados |
| A07 | Identification & Authentication Failures | Sin protección contra fuerza bruta |
| A08 | Software & Data Integrity Failures | Actualizaciones sin verificar firma |
| A09 | Logging & Monitoring Failures | Ataques que nadie detecta |
| A10 | Server-Side Request Forgery | El servidor hace peticiones a destinos del atacante |

::: info Dato
Desde 2021, **XSS** forma parte de la categoría A03 (Injection), junto a SQLi.
:::

## Cómo usarla

- Úsala como **checklist** al planificar la auditoría.
- Asocia cada hallazgo con su código (ej. «Hallazgo 3 — A03: SQLi en `login.php`»).
- Prioriza por riesgo en el informe final.
