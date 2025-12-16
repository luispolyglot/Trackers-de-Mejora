# ICA Tracker Graph Generator 🎯📊⏱️

Una aplicación completa para gestionar y visualizar métricas de **Pronunciación**, **Fluidez** e **Improvisación** con generación de gráficos profesionales y cronómetros ICA integrados.

## ✨ Características Principales

### 🎨 **Interfaz Moderna**

- 🖼️ **Logo personalizado** integrado
- 🌫️ **Fondo gris claro** para mejor legibilidad
- 🎴 **Cards blancas** con sombras y bordes elegantes
- 📱 **Diseño responsive** adaptado a todos los dispositivos

### 🔄 **Flujo de Usuario Intuitivo**

1. **Pantalla de configuración**: Inputs organizados con colores diferenciados
2. **Campo opcional**: Nombre de usuario personalizable
3. **Generación instantánea**: Un clic para crear el gráfico
4. **Vista de resultado**: Gráfico profesional con opción de descarga
5. **Navegación fluida**: Botón para volver a editar

### 📊 **Visualizaciones Profesionales**

- **Recharts**: Librería moderna para gráficos interactivos
- **Métricas circulares**: Indicadores de progreso animados
- **Gráfico de barras**: Visualización clara con colores automáticos
- **Leyenda integrada**: Código de colores explicativo

### 🎨 **Sistema de Colores Inteligente**

- 🔴 **Insuficiente** (0-29%): Rojo
- 🟠 **Suficiente** (30-59%): Naranja
- 🟡 **Adecuado** (60-79%): Amarillo
- 🟢 **Óptimo** (80-100%): Verde

### 💾 **Descarga Avanzada**

- 📸 **Alta calidad**: Imágenes en resolución 2x
- 🏷️ **Nombres personalizados**: Incluye nombre de usuario
- 🖼️ **Formato PNG**: Compatible con cualquier plataforma

### ⏱️ **Cronómetros ICA** (NUEVO)

- 🎯 **3 Cronómetros especializados**: Inmersión (8min), Creación (3min), Activación (5min)
- ▶️ **Inicio único**: Se activan con un clic y no se pueden reiniciar
- 🏁 **Finalización automática**: Se detienen automáticamente al completarse
- ➕ **Extensión de tiempo**: Botones para agregar +10 segundos o +1 minuto
- 📊 **Progreso visual**: Círculo de progreso animado para cada cronómetro
- 🎨 **Estados visuales**: Colores y estilos diferenciados por fase

### 🧭 **Navegación Flotante**

- 🎈 **Navbar flotante**: Acceso rápido entre Gráficos y Cronómetros ICA
- ⚡ **Transiciones suaves**: Cambio fluido entre secciones
- 📱 **Responsive**: Adaptado para todos los dispositivos

## 🚀 Tecnologías

- **React 19** - Biblioteca de UI moderna
- **Vite** - Build tool ultra rápido
- **TailwindCSS** - Framework CSS utility-first
- **Recharts** - Gráficos profesionales para React
- **html-to-image** - Generación de imágenes (más moderno y confiable)
- **Lucide React** - Iconos modernos
- **pnpm** - Gestor de paquetes eficiente

## 💻 Instalación y Desarrollo

```bash
# Instalar dependencias
pnpm install

# Ejecutar servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en: **http://localhost:5173**

```bash
# Construir para producción
pnpm build

# Vista previa del build
pnpm preview
```

## 🎯 Guía de Uso

### 📝 **Configuración**

1. **Logo**: Se muestra automáticamente en header y gráfico
2. **Usuario**: Ingresa nombre opcional (aparecerá en título y archivo)
3. **Métricas**: Introduce porcentajes (0-100%) para cada categoría:
   - 📢 **Pronunciación**: Color verde
   - 💬 **Fluidez**: Color azul
   - 🎭 **Improvisación**: Color púrpura

### 🚀 **Generación**

1. Haz clic en **"🚀 Generar Gráfico"**
2. La pantalla cambia automáticamente al gráfico
3. Visualiza métricas circulares y gráfico de barras
4. Usa **"Descargar Gráfico"** para obtener PNG

### ↩️ **Edición**

- Botón **"Volver a editar"** para modificar valores
- Los cambios se reflejan instantáneamente

## 📊 Visualizaciones

### **Resumen Visual**

- **Círculos de progreso**: Animados con transiciones suaves
- **Colores dinámicos**: Cambian según el rango de valor
- **Tipografía clara**: Valores destacados y legibles

### **Análisis Detallado**

- **Gráfico de barras moderno**: Con Recharts
- **Ejes etiquetados**: Porcentajes y categorías
- **Bordes redondeados**: Estética moderna
- **Colores consistentes**: Mismo sistema que métricas

## 🌐 Deployment en Vercel

Configuración optimizada para Vercel:

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "installCommand": "pnpm install"
}
```

### **Deployment automático:**

1. Conecta repositorio a Vercel
2. Push automáticamente deploys
3. Variables de entorno configuradas

### **Deployment manual:**

```bash
npm i -g vercel
vercel --prod
```

## 📁 Estructura del Proyecto

```
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── CircularMetric.jsx    # Métricas circulares
│   │   ├── CompactBarChart.jsx   # Gráfico de barras con Recharts
│   │   ├── DownloadableChart.jsx # Componente para descarga
│   │   └── Navbar.jsx           # Navegación flotante
│   ├── pages/              # Páginas de la aplicación
│   │   ├── GraphPage.jsx        # Generador de gráficos
│   │   └── TimerPage.jsx        # Cronómetros ICA
│   ├── App.jsx             # Componente principal con navegación
│   ├── main.jsx            # Punto de entrada React
│   └── index.css           # Estilos base con TailwindCSS
├── public/
│   ├── logo.jpg            # Logo de la aplicación
│   └── vite.svg            # Favicon Vite
├── tailwind.config.js      # Configuración TailwindCSS v3
├── postcss.config.js       # PostCSS con TailwindCSS
├── vercel.json             # Configuración Vercel
└── package.json            # Dependencias y scripts
```

## 🎨 Componentes

### **CircularMetric**

- Progreso circular SVG
- Animaciones CSS personalizadas
- Colores dinámicos
- Tipografía destacada

### **ModernBarChart**

- Implementado con Recharts
- Responsive design
- Colores automáticos por rango
- Ejes configurables

### **Flujo Principal**

- Estado de vista (`showChart`)
- Validación de inputs
- Navegación entre pantallas
- Descarga con nombres personalizados

## 🔧 Configuración Avanzada

### **Colores Personalizables**

```javascript
const getColor = (value) => {
  if (value < 30) return '#ef4444' // Rojo
  if (value < 60) return '#f97316' // Naranja
  if (value < 80) return '#eab308' // Amarillo
  return '#22c55e' // Verde
}
```

### **Animaciones**

- Transiciones suaves CSS
- Efectos hover en botones
- Animaciones de progreso
- Transformaciones scale

## 📈 Funcionalidades Premium

- ✅ **Logo personalizado** integrado
- ✅ **Interfaz de dos pantallas** (config/resultado)
- ✅ **Gráficos profesionales** con Recharts
- ✅ **Campo de usuario opcional**
- ✅ **Descarga con nombres personalizados**
- ✅ **Sistema de colores inteligente**
- ✅ **Animaciones y transiciones**
- ✅ **Design system consistente**

¡Tu generador de gráficos profesional está listo para impresionar! 🌟✨
