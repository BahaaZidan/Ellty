import { useMemo, useState } from 'react'

import { Checkbox } from './components/Checkbox'
import { PrimaryButton } from './components/PrimaryButton'

const pages = ['Page 1', 'Page 2', 'Page 3', 'Page 4']

function App() {
  const [checkedPages, setCheckedPages] = useState<Record<string, boolean>>(
    () => Object.fromEntries(pages.map((page) => [page, false])),
  )

  const allChecked = useMemo(
    () => pages.every((page) => checkedPages[page]),
    [checkedPages],
  )

  const partiallyChecked = useMemo(
    () => pages.some((page) => checkedPages[page]) && !allChecked,
    [allChecked, checkedPages],
  )

  const toggleAll = () => {
    const nextValue = !allChecked
    setCheckedPages(Object.fromEntries(pages.map((page) => [page, nextValue])))
  }

  const toggleSingle = (page: string) => {
    setCheckedPages((prev) => ({ ...prev, [page]: !prev[page] }))
  }

  return (
    <div className="min-h-screen bg-[#e2e2e2] flex items-center justify-center px-4">
      <div className="w-[430px] max-w-full rounded-[10px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-[#ededed]">
        <div className="px-6 pt-6 pb-5 flex flex-col gap-4">
          <Checkbox
            label="All pages"
            checked={allChecked}
            indeterminate={partiallyChecked}
            onToggle={toggleAll}
            ariaLabel="Toggle all pages"
          />
          <div className="h-[1px] bg-[#dfdfdf]" />
          <div className="flex flex-col gap-[14px]">
            {pages.map((page) => (
              <Checkbox
                key={page}
                label={page}
                checked={!!checkedPages[page]}
                onToggle={() => toggleSingle(page)}
                ariaLabel={page}
              />
            ))}
          </div>
          <div className="h-[1px] bg-[#dfdfdf] mt-1" />
          <PrimaryButton label="Done" />
        </div>
      </div>
    </div>
  )
}

export default App
