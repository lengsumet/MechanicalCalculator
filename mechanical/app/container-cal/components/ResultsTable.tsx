'use client'

import type { ContainerRow } from '../../../lib/container-cal/types'

interface ResultsTableProps {
  rows?: ContainerRow[]
  summary?: { containerCount: number; totalItems: number }
}

export default function ResultsTable({ rows, summary }: ResultsTableProps) {
  if (!rows || rows.length === 0) return null

  return (
    <div className="mt-6">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border border-gray-300 px-4 py-2">Containers</th>
            <th className="border border-gray-300 px-4 py-2">Number/Containers</th>
            <th className="border border-gray-300 px-4 py-2">Product</th>
            <th className="border border-gray-300 px-4 py-2">Standard</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.sequence} className="odd:bg-white even:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{row.sequence}</td>
              <td className="border border-gray-300 px-4 py-2">{row.number}</td>
              <td className="border border-gray-300 px-4 py-2">{row.productName}</td>
              <td className="border border-gray-300 px-4 py-2">{row.standardNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {summary && (
        <p className="mt-2 text-sm font-medium">
          Container = {summary.containerCount} of {summary.totalItems}
        </p>
      )}
    </div>
  )
}
