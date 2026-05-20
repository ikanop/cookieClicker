import { useEffect, useState } from 'react'
import { UpgradeButton } from './components/upgrades.tsx'
import { formatNumber } from './utils/formatNumber.ts'

type UpgradeType = "passive" | "click"

type Upgrade = {
  id: string
  name: string
  currentCost: number
  level: number
  costMultiplier: number
  type: UpgradeType
  totalSpent: number

  cps?: number
  clickPower?: number
}

function App() {
  const [count, setCount] = useState(0)
  const [totalCookiesEarned, setTotalCookiesEarned] = useState(0)

  const [upgrades, setUpgrades] = useState<Upgrade[]>([
    { id: 'cursor', name: 'Cursor', currentCost: 10, level: 0, costMultiplier: 1.17, cps: 0.1, type: 'passive', totalSpent: 0 },
    { id: 'grandma', name: 'Grandma', currentCost: 100, level: 0, costMultiplier: 1.17, cps: 1, type: 'passive', totalSpent: 0 },
    { id: 'farm', name: 'Farm', currentCost: 1100, level: 0, costMultiplier: 1.17, cps: 8, type: 'passive', totalSpent: 0 },

    { id: 'cookiesPerClick', name: 'Cookies per click', currentCost: 20, level: 0, clickPower: 1, costMultiplier: 10, cps: 0, type: "click", totalSpent: 0 }
  ])

  const totalClickPower = upgrades.reduce((total, u) => total + (u.level * (u?.clickPower ?? 0)), 1)
  const cookiesPerSecond = upgrades.reduce((total, u) => total + (u.level * (u?.cps ?? 0)), 0)

  const clickShop = upgrades.filter(u => u.type === "click")
  const passiveShop = upgrades.filter(u => u.type === "passive")


  const buyUpgrade = (id: string) => {
    const upgradeIndex = (upgrades.findIndex(u => u.id === id))
    const upgrade = upgrades[upgradeIndex]

    if (count >= upgrade.currentCost) {
      setCount(count - upgrade.currentCost)

      const nextUpgrades = [...upgrades]

      nextUpgrades[upgradeIndex] = {
        ...upgrade,
        level: upgrade.level + 1,
        currentCost: Math.floor(upgrade.currentCost * upgrade.costMultiplier),
        totalSpent: upgrade.totalSpent + upgrade.currentCost

      }

      setUpgrades(nextUpgrades)
    }
  }

  const getUpgradeState = (upgrade: Upgrade) => {
    const isUnlocked = totalCookiesEarned >= upgrade.currentCost || upgrade.level > 0
    const canAfford = count >= upgrade.currentCost

    const efficiency =
      upgrade.type === 'passive'
        ? upgrade.currentCost / (upgrade.cps ?? 1)
        : null

    const clickBonus = upgrade.level * (upgrade?.clickPower ?? 0)
    const cpsBonus = upgrade.level * (upgrade?.cps ?? 0)

    return { isUnlocked, canAfford, efficiency, clickBonus, cpsBonus }
  }

  const handleClick = () => {
    setCount(count + totalClickPower)
    setTotalCookiesEarned(totalCookiesEarned + totalClickPower)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => c + cookiesPerSecond)
      setTotalCookiesEarned(t => t + cookiesPerSecond)
    }, 1000)

    return () => clearInterval(interval)
  }, [cookiesPerSecond])

  return (
    <main className="flex h-screen gap-20 text-black bg-white dark:bg-zinc-900 dark:text-white">
      <div className="relative w-1/3 h-full flex flex-col items-center justify-center border">
        <h1 className="absolute top-12 text-4xl">
          Cookies per click {totalClickPower}<br />
          per second: {formatNumber(cookiesPerSecond)}
        </h1>
        <button className="cursor-pointer text-3xl border rounded-full h-100 w-100" onClick={handleClick}>
          Cookies: {formatNumber(count)}
        </button>
      </div>

      <section className="flex w-1/3 flex-col border">
        <h1>Buildings:</h1>

        {passiveShop.map((upgrade) => {
          const { isUnlocked, canAfford, cpsBonus, efficiency } = getUpgradeState(upgrade)

          return isUnlocked ? (
            <UpgradeButton
              key={upgrade.id}
              name={upgrade.name}
              cost={upgrade.currentCost}
              value={cpsBonus}
              canAfford={canAfford}
              efficiency={efficiency}
              totalSpent={upgrade.totalSpent}
              onClick={() => buyUpgrade(upgrade.id)}
            />
          ) : null
        })}
      </section>

      <section className="flex w-1/3 flex-col border">
        <h1>Upgrades</h1>

        {clickShop.map((upgrade) => {
          const { isUnlocked, canAfford, clickBonus, efficiency } = getUpgradeState(upgrade)

          return isUnlocked ? (
            <UpgradeButton
              key={upgrade.id}
              name={upgrade.name}
              cost={upgrade.currentCost}
              value={clickBonus}
              canAfford={canAfford}
              efficiency={efficiency}
              totalSpent={upgrade.totalSpent}
              onClick={() => buyUpgrade(upgrade.id)}
            />
          ) : null
        })}
      </section>
    </main>
  )
}

export default App
