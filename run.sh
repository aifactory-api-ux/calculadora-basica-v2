#!/bin/bash

# Calculadora Básica v2 - Script de inicio local
# Este script inicia un servidor local para probar la aplicación

set -e

# Colores para mensajes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "=========================================="
echo "  Calculadora Básica v2 - Inicio Local"
echo "=========================================="

# Verificar si .env existe, si no, crearlo desde .env.example
if [ ! -f ".env" ]; then
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo -e "${GREEN}✓${NC} .env creado desde .env.example"
    else
        echo -e "${YELLOW}⚠${NC} .env.example no encontrado, usando valores predeterminados"
    fi
fi

# Verificar que los archivos principales existan
if [ ! -f "frontend/index.html" ]; then
    echo -e "${RED}✗ Error: frontend/index.html no encontrado${NC}"
    exit 1
fi

# Verificar si Python está disponible
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    PYTHON_CMD="python"
else
    echo -e "${RED}✗ Error: Python no está instalado${NC}"
    echo "Por favor instala Python 3 para ejecutar este script"
    exit 1
fi

# Obtener puerto del entorno o usar puerto por defecto
PORT=${PORT:-8000}

echo ""
echo -e "${GREEN}Iniciando servidor local...${NC}"
echo ""

# Cambiar al directorio frontend y ejecutar Python HTTP server
cd frontend

# Mostrar URL
echo "=========================================="
echo -e "  La aplicación estará disponible en:"
echo -e "  ${GREEN}http://localhost:${PORT}${NC}"
echo "=========================================="
echo ""
echo "Presiona Ctrl+C para detener el servidor"
echo ""

# Ejecutar servidor
$PYTHON_CMD -m http.server $PORT
