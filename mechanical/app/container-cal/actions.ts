'use server'

import * as store from '../../lib/container-cal/store'
import { calculate } from '../../lib/container-cal/calculator'
import type { ProductConfig, ContainerRow, CalculationResponse } from '../../lib/container-cal/types'

export async function getProducts(): Promise<ProductConfig[]> {
  try {
    return store.getProducts()
  } catch {
    return []
  }
}

export async function calculateContainers(
  productId: string,
  orderNumber: number
): Promise<CalculationResponse> {
  if (!Number.isInteger(orderNumber) || orderNumber <= 0) {
    return { success: false, error: 'Order number must be a positive integer' }
  }

  const products = store.getProducts()
  const product = products.find((p) => p.id === productId)
  if (!product) {
    return { success: false, error: `Product not found: ${productId}` }
  }

  const numbers = calculate(product, orderNumber)

  let savedContainers
  let savedOrder
  try {
    savedContainers = store.saveContainers(productId, numbers)
    savedOrder = store.saveOrder(productId, orderNumber)
  } catch {
    const containerIds = savedContainers ? savedContainers.map((c) => c.id) : []
    const orderId = savedOrder ? savedOrder.id : ''
    store.rollback(containerIds, orderId)
    return { success: false, error: 'Failed to save calculation results' }
  }

  const rows: ContainerRow[] = numbers.map((num, index) => ({
    sequence: index + 1,
    number: num,
    productName: product.name,
    standardNumber: product.standardNumber,
  }))

  return {
    success: true,
    rows,
    summary: {
      containerCount: rows.length,
      totalItems: orderNumber,
    },
  }
}
