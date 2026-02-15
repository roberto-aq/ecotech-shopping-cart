/**
 * Formatea un número a formato moneda
 * @param amount - Número a formatear
 * @param currency - Símbolo de la moneda
 * @returns Número formateado
 */
export const formatCurrency = (
  amount: number,
  currency: string = 'USD'
): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};
