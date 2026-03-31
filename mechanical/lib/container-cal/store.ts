import type { ProductConfig, Container, Order } from './types'

const PRODUCT_CONFIGS: ProductConfig[] = [
  { id: 'p1', name: 'A1001', standardNumber: 360, isCalculate: false },
  { id: 'p2', name: 'A1002', standardNumber: 360, isCalculate: true },
  { id: 'p3', name: 'A2001', standardNumber: 540, isCalculate: false },
  { id: 'p4', name: 'A2002', standardNumber: 540, isCalculate: true },
]

let containers: Container[] = []
let orders: Order[] = []

export function getProducts(): ProductConfig[] {
  return PRODUCT_CONFIGS
}

export function saveContainers(productId: string, numbers: number[]): Container[] {
  const records: Container[] = numbers.map((number) => ({
    id: crypto.randomUUID(),
    productId,
    number,
  }))
  containers.push(...records)
  return records
}

export function saveOrder(productId: string, orderNumber: number): Order {
  const record: Order = {
    id: crypto.randomUUID(),
    productId,
    orderNumber,
  }
  orders.push(record)
  return record
}

export function rollback(containerIds: string[], orderId: string): void {
  const idSet = new Set(containerIds)
  containers = containers.filter((c) => !idSet.has(c.id))
  orders = orders.filter((o) => o.id !== orderId)
}
