'use client'

import { useState, useEffect } from 'react'
import type { ProductConfig, CalculationResponse } from '../../../lib/container-cal/types'
import { getProducts, calculateContainers } from '../actions'
import ResultsTable from './ResultsTable'

export default function ContainerCalForm() {
  const [products, setProducts] = useState<ProductConfig[]>([])
  const [productsError, setProductsError] = useState<string | null>(null)

  const [selectedProductId, setSelectedProductId] = useState<string>('')
  const [orderNumber, setOrderNumber] = useState<string>('')
  const [errors, setErrors] = useState<{ product?: string; orderNumber?: string }>({})
  const [result, setResult] = useState<CalculationResponse | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    getProducts().then((data) => {
      if (!data || data.length === 0) {
        setProductsError('Could not load products. Please try again later.')
      } else {
        setProducts(data)
      }
    })
  }, [])

  function validate(): { product?: string; orderNumber?: string } {
    const errs: { product?: string; orderNumber?: string } = {}
    if (!selectedProductId) {
      errs.product = 'Please select a product'
    }
    if (!orderNumber) {
      errs.orderNumber = 'Please enter an order number'
    } else {
      const parsed = Number(orderNumber)
      if (!Number.isInteger(parsed) || parsed <= 0) {
        errs.orderNumber = 'Order number must be a positive whole number'
      }
    }
    return errs
  }

  const parsedOrder = Number(orderNumber)
  const isInvalid =
    !selectedProductId ||
    !orderNumber ||
    !Number.isInteger(parsedOrder) ||
    parsedOrder <= 0

  async function handleSubmit() {
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})
    setServerError(null)
    setIsLoading(true)

    const response = await calculateContainers(selectedProductId, parseInt(orderNumber, 10))

    if (response.success) {
      setResult(response)
    } else {
      setServerError(response.error ?? 'An unexpected error occurred.')
    }

    setIsLoading(false)
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {productsError && (
        <p className="mb-4 text-red-600 text-sm">{productsError}</p>
      )}

      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="product" className="block text-sm font-medium mb-1">
            Product
          </label>
          <select
            id="product"
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 w-full text-sm"
          >
            <option value="">-- Select a product --</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.product && (
            <p className="mt-1 text-red-600 text-xs">{errors.product}</p>
          )}
        </div>

        <div>
          <label htmlFor="orderNumber" className="block text-sm font-medium mb-1">
            Order Number
          </label>
          <input
            id="orderNumber"
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 w-full text-sm"
          />
          {errors.orderNumber && (
            <p className="mt-1 text-red-600 text-xs">{errors.orderNumber}</p>
          )}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading || isInvalid}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed self-start"
        >
          {isLoading ? 'Calculating...' : 'Send'}
        </button>
      </div>

      {serverError && (
        <p className="mt-4 text-red-600 text-sm">{serverError}</p>
      )}

      {result?.success && (
        <ResultsTable rows={result.rows} summary={result.summary} />
      )}
    </div>
  )
}
