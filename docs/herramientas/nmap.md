# Análisis con Nmap

**Nmap** es la herramienta de referencia para descubrir hosts, puertos abiertos y servicios.

<div class="dos-columnas invertida">
<div>

![Captura de un escaneo Nmap](/capturas/nmap-scan.png)

</div>
<div>

### Qué obtenemos

Un escaneo con `-sV` revela qué servicio y versión escucha en cada puerto. Con esa versión se pueden buscar **CVE conocidos** (A06: componentes vulnerables).

Captura de un escaneo `-sV -O` sobre la máquina del laboratorio.

</div>
</div>

## Instalación

```bash
sudo apt update && sudo apt install -y nmap
nmap --version
```

## Comandos básicos

```bash
# Escaneo rápido de los 1000 puertos más comunes
nmap 192.168.56.101

# Versiones de servicios y detección de SO
nmap -sV -O 192.168.56.101

# Todos los puertos
nmap -p- -T4 192.168.56.101

# Guardar resultados
nmap -sV -oN resultado.txt 192.168.56.101
```

## Scripts NSE para web

```bash
# Enumerar directorios y métodos HTTP
nmap -p80,443 --script http-enum,http-methods 192.168.56.101

# Detectar vulnerabilidades comunes
nmap -p80 --script vuln 192.168.56.101

# Buscar posible XSS/SQLi (básico)
nmap -p80 --script http-sql-injection,http-stored-xss 192.168.56.101
```

::: warning Importante
Los escaneos intensivos generan mucho ruido y pueden ser detectados por un IDS. Hazlos solo con permiso.
:::
