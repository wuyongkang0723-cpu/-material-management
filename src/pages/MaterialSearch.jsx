import React, { useState } from 'react'
import FilterPanel from '../components/FilterPanel'
import MaterialList from '../components/MaterialList'
import { MaterialDetailDrawer } from './FileManagement'

export default function MaterialSearch() {
  const [showFilter, setShowFilter] = useState(true)
  const [showDetail, setShowDetail] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState(null)
  const [savedPresets, setSavedPresets] = useState([])

  const handleSelectMaterial = (material) => {
    setSelectedMaterial(material)
    setShowDetail(true)
  }

  const handleCloseDetail = () => {
    setShowDetail(false)
    setSelectedMaterial(null)
  }

  const handleSavePreset = (preset) => {
    setSavedPresets(prev => [...prev, preset])
  }

  const handleApplyPreset = (preset) => {
    console.log('应用快捷搜索:', preset.name, preset.filters)
    // 应用筛选条件
  }

  const handleDeletePreset = (index) => {
    setSavedPresets(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex gap-6">
      {/* 左侧筛选面板 */}
      <FilterPanel
        show={showFilter}
        onClose={() => setShowFilter(false)}
        savedPresets={savedPresets}
        onSavePreset={handleSavePreset}
        onApplyPreset={handleApplyPreset}
        onDeletePreset={handleDeletePreset}
      />

      {/* 中部素材列表 */}
      <main className="flex-1 min-w-0">
        <MaterialList
          showFilter={showFilter}
          onToggleFilter={() => setShowFilter(!showFilter)}
          onSelectMaterial={handleSelectMaterial}
          savedPresets={savedPresets}
          onApplyPreset={handleApplyPreset}
          onDeletePreset={handleDeletePreset}
        />
      </main>

      {/* 右侧详情抽屉 */}
      <MaterialDetailDrawer
        visible={!!selectedMaterial}
        onClose={handleCloseDetail}
        file={selectedMaterial}
        editable={false}
      />
    </div>
  )
}
