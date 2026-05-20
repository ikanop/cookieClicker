import { formatNumber } from '../utils/formatNumber.ts'

type UpgradeButtonProps = {
  name: string
  cost: number
  value: number
  canAfford: boolean
  efficiency?: number | null
  totalSpent: number
  onClick: () => void
}

export function UpgradeButton({ name, cost, value, canAfford, efficiency, totalSpent, onClick }: UpgradeButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={!canAfford}
      className={`h-[20%] border-t border-b cursor-pointer ${canAfford ? "bg-green-300 dark:bg-green-500" : "bg-gray-400"}`}
    >
      {name} (+{formatNumber(value)}) - Cost: {cost}<br />
      Efficiency (Lower is better): {efficiency}<br />
      Total Spent: {totalSpent}
    </button>
  )
}
