# Checklist y laboratorio

## Laboratorio seguro con Docker

```bash
# DVWA (Damn Vulnerable Web Application)
docker run --rm -it -p 8080:80 vulnerables/web-dvwa

# OWASP Juice Shop
docker run --rm -p 3000:3000 bkimminich/juice-shop
```

Accede a `http://localhost:8080` (DVWA, usuario `admin` / contraseña `password`) y `http://localhost:3000` (Juice Shop).

## Checklist de auditoría

- [ ] Alcance y autorización documentados
- [ ] Escaneo de puertos y servicios con Nmap
- [ ] Revisión de cabeceras de seguridad
- [ ] Pruebas de autenticación y control de acceso (A01, A07)
- [ ] Pruebas de inyección: SQLi y XSS (A03)
- [ ] Revisión de componentes y versiones (A06)
- [ ] Comprobación de TLS y cifrado (A02)
- [ ] Informe con riesgo y recomendaciones

::: tip Informe
Para cada hallazgo incluye: descripción, evidencia (captura), impacto, código OWASP y recomendación de mitigación.
:::
