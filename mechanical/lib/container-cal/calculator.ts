import { ProductConfig } from './types'

export function calculateEvenDistribution(
  orderNumber: number,
  standardNumber: number
): number[] {
  const containerCount = Math.ceil(orderNumber / standardNumber)
  const base = Math.floor(orderNumber / containerCount)
  const remainder = orderNumber % containerCount

  return Array.from({ length: containerCount }, (_, i) =>
    i < remainder ? base + 1 : base
  )
}

export function calculateFillFirst(
  orderNumber: number,
  standardNumber: number
): number[] {
  const fullContainers = Math.floor(orderNumber / standardNumber)
  const lastContainer = orderNumber % standardNumber

  const result = Array(fullContainers).fill(standardNumber)
  if (lastContainer > 0) {
    result.push(lastContainer)
  }
  return result
}

export function calculate(
  product: ProductConfig,
  orderNumber: number
): number[] {
  if (product.isCalculate) {
    return calculateFillFirst(orderNumber, product.standardNumber)
  }
  return calculateEvenDistribution(orderNumber, product.standardNumber)
}
