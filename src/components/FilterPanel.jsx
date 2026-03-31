import React, { useState } from 'react'
import {
  FolderIcon,
  User,
  Tag,
  File,
  HardDrive,
  Calendar,
  Clock,
  ChevronLeft,
  Plus,
} from 'lucide-react'
import MultiSelect from './MultiSelect'

// 模拟选项数据
const mockOptions = {
  customers: ['客户A', '客户B', '客户C'],
  brands: { '客户A': ['品牌X'], '客户B': ['品牌Y'], '客户C': ['品牌Z'] },
  products: {
    '品牌X': ['产品1', '产品3'],
    '品牌Y': ['产品2', '产品5'],
    '品牌Z': ['产品4'],
  },
  projects: {
    '产品1': ['项目甲', '项目丁'],
    '产品2': ['项目乙', '项目甲'],
    '产品3': ['项目甲'],
    '产品4': ['项目丙'],
    '产品5': ['项目乙'],
  },
  adders: ['张三', '李四', '王五', '赵六'],
  uploaders: ['张三', '李四', '孙七', '周八'],
  tagOptions: ['人像', '室内', '自然', '雪山', '建筑', '现代', '产品', '数码', '城市', '夜景', '美食', '西餐', '纹理', '背景', '科技'],
  folders: ['全部文件', '人物', '风景', '建筑', '产品', '美食', '纹理', '背景'],
  fileSources: ['本地上传', '网络收集', '任务归档'],
  fileTypes: ['图片', '视频', '文案', '素材', '成片'],
  writers: ['甲', '乙', '丙'],
  photographers: ['A', 'B', 'C'],
  editors: ['①', '②', '③'],
  shootTypes: ['内景', '外景', '棚拍', '随拍'],
  editTypes: ['粗剪', '精剪', '特效', '调色'],
  actors: ['演员1', '演员2', '演员3'],
  locations: ['场地A', '场地B', '场地C'],
  costumes: ['服装1', '服装2', '服装3'],
  props: ['道具1', '道具2', '道具3'],
}

// 多选组件（checkbox样式）
function CheckboxMulti({ label, icon: Icon, options }) {
  const [selected, setSelected] = useState([])

  const toggle = (opt) => {
    setSelected(prev =>
      prev.includes(opt) ? prev.filter(v => v !== opt) : [...prev, opt]
    )
  }

  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1.5">
        {Icon && <Icon className="w-4 h-4 text-gray-400" />}
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
              selected.includes(opt)
                ? 'bg-blue-50 border-blue-500 text-blue-600'
                : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

// 日期范围组件
function DateRange({ label, icon: Icon }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
        {Icon && <Icon className="w-4 h-4 text-gray-400" />}
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="date"
          className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <span className="text-gray-400">至</span>
        <input
          type="date"
          className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>
  )
}

// 尺寸范围组件
function SizeRange() {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
        <HardDrive className="w-4 h-4 text-gray-400" />
        尺寸
      </label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="宽度"
          className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <span className="text-gray-400">×</span>
        <input
          type="number"
          placeholder="高度"
          className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>
  )
}

// 时长范围组件
function DurationRange() {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
        <Clock className="w-4 h-4 text-gray-400" />
        时长
      </label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          placeholder="最小(秒)"
          className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <span className="text-gray-400">至</span>
        <input
          type="number"
          placeholder="最大(秒)"
          className="flex-1 px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>
  )
}

// 搜索文字组件
function SearchInput({ label, icon: Icon, placeholder }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1.5 flex items-center gap-1.5">
        {Icon && <Icon className="w-4 h-4 text-gray-400" />}
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  )
}

// 保存快捷搜索弹窗
function SavePresetModal({ visible, onClose, onSave }) {
  const [name, setName] = useState('')

  if (!visible) return null

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim())
      setName('')
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-80 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">保存快捷搜索</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="输入快捷搜索名称"
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          autoFocus
        />
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim()}
            className={`flex-1 px-4 py-2 text-sm text-white rounded-lg ${
              name.trim() ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  )
}

export default function FilterPanel({ show, onClose, savedPresets = [], onSavePreset, onApplyPreset, onDeletePreset }) {
  const [filters, setFilters] = useState({
    customers: [],
    brands: [],
    products: [],
    projects: [],
    adders: [],
    uploaders: [],
    tagOptions: [],
    folders: [],
    writers: [],
    photographers: [],
    editors: [],
    actors: [],
    locations: [],
    costumes: [],
    props: [],
  })
  const [showSaveModal, setShowSaveModal] = useState(false)

  const handleSavePreset = (name) => {
    if (onSavePreset) {
      onSavePreset({ name, filters })
    }
  }

  const handleReset = () => {
    setFilters({
      customers: [],
      brands: [],
      products: [],
      projects: [],
      adders: [],
      uploaders: [],
      tagOptions: [],
      folders: [],
      writers: [],
      photographers: [],
      editors: [],
      actors: [],
      locations: [],
      costumes: [],
      props: [],
    })
  }

  // 级联联动处理
  const handleCustomerChange = (customers) => {
    setFilters(prev => ({
      ...prev,
      customers,
      brands: [],
      products: [],
      projects: [],
    }))
  }

  const handleBrandChange = (brands) => {
    setFilters(prev => ({
      ...prev,
      brands,
      products: [],
      projects: [],
    }))
  }

  const handleProductChange = (products) => {
    setFilters(prev => ({
      ...prev,
      products,
      projects: [],
    }))
  }

  return (
    <aside
      className={`bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 flex flex-col ${
        show ? 'opacity-100' : 'opacity-0 w-0'
      }`}
      style={{ minWidth: show ? '320px' : '0', height: 'calc(100vh - 56px)' }}
    >
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-gray-900">筛选条件</span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <ChevronLeft className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
          {/* 级联筛选 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <FolderIcon className="w-4 h-4" />
              级联筛选
            </h3>
            <MultiSelect
              label="客户"
              options={mockOptions.customers}
              value={filters.customers}
              onChange={handleCustomerChange}
              searchable
            />
            <MultiSelect
              label="品牌"
              options={filters.customers.flatMap(c => mockOptions.brands[c] || [])}
              value={filters.brands}
              onChange={handleBrandChange}
              searchable
              placeholder="请先选择客户"
            />
            <MultiSelect
              label="产品"
              options={filters.brands.flatMap(b => mockOptions.products[b] || [])}
              value={filters.products}
              onChange={handleProductChange}
              searchable
              placeholder="请先选择品牌"
            />
            <MultiSelect
              label="项目"
              options={filters.products.flatMap(p => mockOptions.projects[p] || [])}
              value={filters.projects}
              onChange={(v) => setFilters(prev => ({ ...prev, projects: v }))}
              searchable
              placeholder="请先选择产品"
            />
          </div>

          <div className="border-t border-gray-100"></div>

          {/* 人员筛选 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <User className="w-4 h-4" />
              人员筛选
            </h3>
            <MultiSelect
              label="添加人"
              options={mockOptions.adders}
              value={filters.adders}
              onChange={(v) => setFilters(prev => ({ ...prev, adders: v }))}
              searchable
            />
            <MultiSelect
              label="上传人"
              options={mockOptions.uploaders}
              value={filters.uploaders}
              onChange={(v) => setFilters(prev => ({ ...prev, uploaders: v }))}
              searchable
            />
            <MultiSelect
              label="文案负责人"
              options={mockOptions.writers}
              value={filters.writers}
              onChange={(v) => setFilters(prev => ({ ...prev, writers: v }))}
              searchable
            />
            <MultiSelect
              label="拍摄负责人"
              options={mockOptions.photographers}
              value={filters.photographers}
              onChange={(v) => setFilters(prev => ({ ...prev, photographers: v }))}
              searchable
            />
            <MultiSelect
              label="剪辑负责人"
              options={mockOptions.editors}
              value={filters.editors}
              onChange={(v) => setFilters(prev => ({ ...prev, editors: v }))}
              searchable
            />
          </div>

          <div className="border-t border-gray-100"></div>

          {/* 内容筛选 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              内容筛选
            </h3>
            <MultiSelect
              label="标签"
              options={mockOptions.tagOptions}
              value={filters.tagOptions}
              onChange={(v) => setFilters(prev => ({ ...prev, tagOptions: v }))}
              searchable
            />
            <SearchInput label="标记" icon={Tag} placeholder="输入标记关键词" />
            <MultiSelect
              label="文件夹"
              options={mockOptions.folders}
              value={filters.folders}
              onChange={(v) => setFilters(prev => ({ ...prev, folders: v }))}
            />
            <CheckboxMulti
              label="文件来源"
              icon={File}
              options={mockOptions.fileSources}
            />
            <CheckboxMulti label="文件类型" options={mockOptions.fileTypes} />
          </div>

          <div className="border-t border-gray-100"></div>

          {/* 属性筛选 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <HardDrive className="w-4 h-4" />
              属性筛选
            </h3>
            <SizeRange />
            <DurationRange />
            <DateRange label="添加日期" icon={Calendar} />
            <DateRange label="上传日期" icon={Calendar} />
          </div>

          <div className="border-t border-gray-100"></div>

          {/* 类型筛选 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <File className="w-4 h-4" />
              类型筛选
            </h3>
            <CheckboxMulti label="拍摄类型" options={mockOptions.shootTypes} />
            <CheckboxMulti label="剪辑类型" options={mockOptions.editTypes} />
          </div>

          <div className="border-t border-gray-100"></div>

          {/* 资源筛选 */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <User className="w-4 h-4" />
              资源筛选
            </h3>
            <MultiSelect
              label="演员"
              options={mockOptions.actors}
              value={filters.actors}
              onChange={(v) => setFilters(prev => ({ ...prev, actors: v }))}
              searchable
            />
            <MultiSelect
              label="场地"
              options={mockOptions.locations}
              value={filters.locations}
              onChange={(v) => setFilters(prev => ({ ...prev, locations: v }))}
              searchable
            />
            <MultiSelect
              label="服装"
              options={mockOptions.costumes}
              value={filters.costumes}
              onChange={(v) => setFilters(prev => ({ ...prev, costumes: v }))}
              searchable
            />
            <MultiSelect
              label="道具"
              options={mockOptions.props}
              value={filters.props}
              onChange={(v) => setFilters(prev => ({ ...prev, props: v }))}
              searchable
            />
          </div>

          <div className="border-t border-gray-100"></div>

          {/* 关联筛选 */}
          <SearchInput label="关联文案" icon={File} placeholder="输入关联文案" />
        </div>

        {/* 固定底部区域 */}
        <div className="p-4 border-t border-gray-100 bg-white">
          {/* 操作按钮 */}
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="flex-1 px-4 py-2.5 text-sm text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              重置
            </button>
            <button
              onClick={() => setShowSaveModal(true)}
              className="flex-1 px-4 py-2.5 text-sm text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
            >
              保存常用
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
              查找
            </button>
          </div>
        </div>

        {/* 保存弹窗 */}
        <SavePresetModal
          visible={showSaveModal}
          onClose={() => setShowSaveModal(false)}
          onSave={handleSavePreset}
        />
    </aside>
  )
}
