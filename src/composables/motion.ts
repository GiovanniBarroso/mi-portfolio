/**
 * Preferencia de movimiento del sistema, leída una sola vez.
 * Las animaciones con CSS se cortan además en main.css; esto es para lo
 * que se decide en JS (scroll suave, transición de tema).
 */
export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
