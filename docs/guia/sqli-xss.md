# SQL Injection y XSS

Ambas pertenecen a **A03: Injection**: el atacante introduce datos que la aplicación interpreta como código.

## SQL Injection (SQLi)

Ocurre cuando una consulta SQL se construye concatenando entrada del usuario.

```php
// ❌ Vulnerable
$sql = "SELECT * FROM users WHERE user = '$user' AND pass = '$pass'";
```

Con la entrada `' OR '1'='1' -- ` la condición siempre se cumple y se omite la autenticación.

![SQL Injection en DVWA: la consulta devuelve todos los usuarios](/capturas/sqli-login.png)

**Corrección: consultas preparadas**

```php
// ✅ Seguro
$stmt = $pdo->prepare('SELECT * FROM users WHERE user = ? AND pass = ?');
$stmt->execute([$user, $hash]);
```

### Detección con sqlmap (solo en laboratorio)

```bash
sqlmap -u "http://localhost:8080/vulnerabilities/sqli/?id=1&Submit=Submit" \
       --cookie="PHPSESSID=xxxx; security=low" --batch --dbs
```

## Cross-Site Scripting (XSS)

El atacante consigue que el navegador de la víctima ejecute JavaScript ajeno.

| Tipo | Descripción |
|------|-------------|
| Reflejado | El payload viaja en la URL y se refleja en la respuesta |
| Almacenado | Se guarda en la base de datos y afecta a todos los visitantes |
| DOM-based | La vulnerabilidad está en el JavaScript del cliente |

Prueba clásica (en laboratorio): `<script>alert(document.domain)</script>`

![XSS reflejado en DVWA: el navegador ejecuta el script](/capturas/xss-alert.png)

**Corrección**: escapar la salida según el contexto, validar entradas y definir una política CSP.

```bash
# Comprobar cabeceras de seguridad (CSP, X-Frame-Options...)
curl -I https://ejemplo.com
```

::: tip Defensa en profundidad
Combina consultas preparadas, escape de salida, cabeceras CSP y un WAF. Ninguna medida por sí sola es suficiente.
:::
