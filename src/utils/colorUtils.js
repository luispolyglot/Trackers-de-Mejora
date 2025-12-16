/**
 * Funciones de color específicas para cada métrica del ICA
 * Cada métrica tiene rangos de evaluación diferentes y apropiados
 */

/**
 * Color para Pronunciación - Rangos más estrictos
 * @param {number} value - Valor porcentual (0-100)
 * @returns {string} Color hexadecimal
 */
export const colorPron = (value) => {
  if (value < 50) return '#ef4444'    // Rojo: <50% - Insuficiente
  if (value <= 74) return '#f59e0b'   // Naranja: 50-74% - Suficiente
  if (value <= 88) return '#facc15'   // Amarillo: 75-88% - Adecuado
  return '#22c55e'                    // Verde: >88% - Óptimo
}

/**
 * Color para Fluidez - Rangos intermedios
 * @param {number} value - Valor porcentual (0-100)
 * @returns {string} Color hexadecimal
 */
export const colorFlu = (value) => {
  if (value < 40) return '#ef4444'    // Rojo: <40% - Insuficiente
  if (value <= 55) return '#f59e0b'   // Naranja: 40-55% - Suficiente
  if (value <= 65) return '#facc15'   // Amarillo: 56-65% - Adecuado
  return '#22c55e'                    // Verde: >65% - Óptimo
}

/**
 * Color para Improvisación - Rangos más permisivos
 * @param {number} value - Valor porcentual (0-100)
 * @returns {string} Color hexadecimal
 */
export const colorImpro = (value) => {
  if (value < 10) return '#ef4444'    // Rojo: <10% - Insuficiente
  if (value <= 20) return '#f59e0b'   // Naranja: 10-20% - Suficiente
  if (value <= 34) return '#facc15'   // Amarillo: 21-34% - Adecuado
  return '#22c55e'                    // Verde: >34% - Óptimo
}

/**
 * Función principal que selecciona el color apropiado según la métrica
 * @param {number} value - Valor porcentual (0-100)
 * @param {string} metricType - Tipo de métrica (ej: "Pronunciación", "Fluidez", etc.)
 * @returns {string} Color hexadecimal apropiado para la métrica
 */
export const getMetricColor = (value, metricType) => {
  const type = metricType?.toLowerCase()
  
  if (type?.includes('pronunciación') || type?.includes('pronunciacion')) {
    return colorPron(value)
  }
  
  if (type?.includes('fluidez')) {
    return colorFlu(value)
  }
  
  if (type?.includes('improvisación') || type?.includes('improvisacion')) {
    return colorImpro(value)
  }
  
  // Fallback para métricas no reconocidas - usa pronunciación como default
  return colorPron(value)
}

/**
 * Obtiene el nivel de desempeño basado en el color
 * @param {string} color - Color hexadecimal
 * @returns {string} Nivel de desempeño
 */
export const getPerformanceLevel = (color) => {
  switch (color) {
    case '#22c55e': return 'Óptimo'
    case '#facc15': return 'Adecuado'
    case '#f59e0b': return 'Suficiente'
    case '#ef4444': return 'Insuficiente'
    default: return 'Sin clasificar'
  }
}
