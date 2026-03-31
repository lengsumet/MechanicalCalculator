export interface ProductConfig {
  id: string
  name: string
  standardNumber: number
  isCalculate: boolean
}

export interface Container {
  id: string
  productId: string
  number: number
}

export interface Order {
  id: string
  productId: string
  orderNumber: number
}

export interface ContainerRow {
  sequence: number      // 1-indexed
  number: number        // items in this container
  productName: string
  standardNumber: number
}

export interface CalculationResponse {
  success: boolean
  rows?: ContainerRow[]
  summary?: { containerCount: number; totalItems: number }
  error?: string
}
