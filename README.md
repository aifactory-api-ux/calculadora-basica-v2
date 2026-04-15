# Calculadora Básica v2

Una aplicación web de calculadora básica que implementa operaciones aritméticas fundamentales (suma y resta) utilizando tecnologías web estándar.

## Características

- Operaciones de suma y resta
- Interfaz de usuario intuitiva y responsiva
- Validación de entrada en tiempo real
- Persistencia de historial de operaciones en localStorage
- Diseño moderno y limpio

## Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript ES6+
- Git
- GitHub Pages (despliegue)

## Estructura del Proyecto

```
/
├── index.html              # Punto de entrada principal
├── frontend/
│   ├── src/
│   │   ├── main.js               # Punto de entrada de la aplicación
│   │   ├── components/
│   │   │   ├── Calculator.js     # Componente de calculadora
│   │   │   └── ErrorMessage.js   # Componente de mensajes de error
│   │   ├── controllers/
│   │   │   └── CalculatorController.js  # Controlador de la calculadora
│   │   ├── validators/
│   │   │   └── OperationValidator.js    # Validador de operaciones
│   │   ├── logic/
│   │   │   └── OperationLogic.js        # Lógica de operaciones
│   │   ├── formatters/
│   │   │   └── ResultFormatter.js       # Formateador de resultados
│   │   ├── history/
│   │   │   └── OperationHistory.js      # Gestor de historial
│   │   ├── utils/
│   │   │   └── uuid.js                 # Generador de UUID
│   │   └── state/
│   │       └── useCalculatorState.js    # Gestión de estado
│   └── styles/
│       └── main.css              # Estilos principales
├── .gitignore                # Archivo de exclusión de Git
├── .env.example              # Plantilla de variables de entorno
└── run.sh                    # Script de inicio local
```

## Instalación y Uso Local

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Git instalado
- Python 3 (opcional, para usar run.sh)

### Pasos para Ejecutar

1. **Clonar el repositorio**

   ```bash
   git clone <url-del-repositorio>
   cd <nombre-del-proyecto>
   ```

2. **Ejecutar la aplicación**

   Puedes usar el script proporcionado:

   ```bash
   chmod +x run.sh
   ./run.sh
   ```

   O manualmente con Python:

   ```bash
   cd frontend
   python3 -m http.server 8000
   ```

3. **Acceder a la aplicación**

   Abre tu navegador y visita: `http://localhost:8000`

## Variables de Entorno

| Variable    | Descripción                                      | Valor Predeterminado       |
|-------------|--------------------------------------------------|---------------------------|
| PUBLIC_URL  | URL base para activos estáticos (GitHub Pages)  | `/calculadora-v2/`        |
| HISTORY_KEY | Clave para localStorage del historial           | `operation_history`       |

Para configurar, copia `.env.example` a `.env` y ajusta los valores:

```bash
cp .env.example .env
```

## Despliegue en GitHub Pages

1. Ve a la configuración del repositorio en GitHub
2. En "Pages", selecciona la rama `gh-pages` (o `main` si está configurada)
3. Guarda los cambios
4. La aplicación estará disponible en `https://<tu-usuario>.github.io/<repositorio>/`

## Uso de la Calculadora

1. Ingresa el primer número en el campo "Primer operando"
2. Ingresa el segundo número en el campo "Segundo operando"
3. Selecciona la operación: "Suma" o "Resta"
4. Haz clic en "Calcular"
5. El resultado se mostrará automáticamente

## Historial de Operaciones

Las operaciones se guardan automáticamente en el historial. Puedes:
- Ver todas las operaciones realizadas
- Limpiar el historial haciendo clic en "Limpiar Historial"

## Licencia

MIT License
