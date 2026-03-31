import React, { useState, useRef, useEffect } from 'react'
import {
  Search,
  ChevronDown,
  Check,
  ChevronRight,
  X,
  RotateCcw,
} from 'lucide-react'

// ============ 模拟数据 ============
const mockData = {
  stats: {
    total: 1256,
    today: 12,
    threeDays: 45,
    sevenDays: 128,
    thirtyDays: 324,
    typeBreakdown: {
      文案: 156,
      素材: 456,
      成片: 89,
      图片: 412,
      视频: 143,
    },
  },
  trend: [
    { date: '03-23', 文案: 8, 素材: 18, 成片: 4, 图片: 15, 视频: 6 },
    { date: '03-24', 文案: 12, 素材: 22, 成片: 5, 图片: 20, 视频: 8 },
    { date: '03-25', 文案: 15, 素材: 28, 成片: 7, 图片: 25, 视频: 12 },
    { date: '03-26', 文案: 10, 素材: 20, 成片: 3, 图片: 18, 视频: 9 },
    { date: '03-27', 文案: 18, 素材: 32, 成片: 9, 图片: 30, 视频: 15 },
    { date: '03-28', 文案: 14, 素材: 26, 成片: 6, 图片: 22, 视频: 11 },
    { date: '03-29', 文案: 12, 素材: 28, 成片: 7, 图片: 32, 视频: 14 },
  ],
  distributions: {
    customers: [
      { name: '客户A', count: 456, percentage: 36 },
      { name: '客户B', count: 389, percentage: 31 },
      { name: '客户C', count: 278, percentage: 22 },
      { name: '客户D', count: 133, percentage: 11 },
    ],
    brands: [
      { name: '品牌X', count: 320, percentage: 28 },
      { name: '品牌Y', count: 280, percentage: 24 },
      { name: '品牌Z', count: 220, percentage: 19 },
      { name: '品牌W', count: 180, percentage: 16 },
    ],
    products: [
      { name: '产品A', count: 245, percentage: 32 },
      { name: '产品B', count: 198, percentage: 26 },
      { name: '产品C', count: 156, percentage: 20 },
      { name: '产品D', count: 112, percentage: 14 },
    ],
    projects: [
      { name: '项目甲', count: 180, percentage: 28 },
      { name: '项目乙', count: 156, percentage: 24 },
      { name: '项目丙', count: 132, percentage: 20 },
      { name: '项目丁', count: 98, percentage: 15 },
    ],
    creative: [
      { name: '春节促销海报', creativeDirection: '国潮风', count: 245, percentage: 25 },
      { name: '产品展示视频', creativeDirection: '简约风', count: 198, percentage: 20 },
      { name: '科技发布会开场', creativeDirection: '科技风', count: 168, percentage: 17 },
      { name: '儿童节活动页', creativeDirection: '可爱风', count: 145, percentage: 15 },
    ],
    fileTypes: [
      { name: '图片', count: 412, percentage: 33 },
      { name: '素材', count: 456, percentage: 36 },
      { name: '视频', count: 143, percentage: 11 },
      { name: '文案', count: 156, percentage: 12 },
      { name: '成片', count: 89, percentage: 7 },
    ],
    tags: [
      { name: '人像', count: 156 },
      { name: '室内', count: 134 },
      { name: '自然', count: 112 },
      { name: '建筑', count: 98 },
    ],
  },
  rankings: {
    customers: [
      { rank: 1, name: '客户A', total: 456, 文案: 56, 素材: 180, 成片: 32, 图片: 145, 视频: 43 },
      { rank: 2, name: '客户B', total: 389, 文案: 45, 素材: 156, 成片: 28, 图片: 120, 视频: 40 },
      { rank: 3, name: '客户C', total: 278, 文案: 32, 素材: 98, 成片: 18, 图片: 95, 视频: 35 },
      { rank: 4, name: '客户D', total: 133, 文案: 23, 素材: 22, 成片: 11, 图片: 52, 视频: 25 },
    ],
    brands: [
      { rank: 1, name: '品牌X', total: 320, 文案: 38, 素材: 120, 成片: 25, 图片: 98, 视频: 39 },
      { rank: 2, name: '品牌Y', total: 280, 文案: 32, 素材: 105, 成片: 22, 图片: 88, 视频: 33 },
    ],
    products: [
      { rank: 1, name: '产品A', total: 245, 文案: 28, 素材: 95, 成片: 18, 图片: 72, 视频: 32 },
    ],
    projects: [
      { rank: 1, name: '项目甲', total: 180, 文案: 22, 素材: 68, 成片: 12, 图片: 55, 视频: 23 },
    ],
    creative: [
      { rank: 1, name: '春节促销海报', creativeDirection: '国潮风', total: 245, 文案: 32, 素材: 88, 成片: 18, 图片: 78, 视频: 29 },
      { rank: 2, name: '产品展示视频', creativeDirection: '简约风', total: 198, 文案: 28, 素材: 75, 成片: 15, 图片: 58, 视频: 22 },
      { rank: 3, name: '科技发布会开场', creativeDirection: '科技风', total: 168, 文案: 22, 素材: 62, 成片: 14, 图片: 48, 视频: 22 },
    ],
    tags: [
      { rank: 1, name: '人像', total: 156, 文案: 18, 素材: 56, 成片: 12, 图片: 52, 视频: 18 },
    ],
  },
}

const fileTypes = ['全部', '文案', '素材', '成片', '图片', '视频']
const fileTypeColors = {
  文案: '#8B5CF6',
  素材: '#3B82F6',
  成片: '#10B981',
  图片: '#F59E0B',
  视频: '#EF4444',
}

// ============ 单选下拉组件 ============
function SingleSelect({ options, value, onChange, placeholder = '请选择' }) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const displayOptions = search ? options.filter(opt => opt.toLowerCase().includes(search.toLowerCase())) : options

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1.5 text-sm text-left bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors flex items-center justify-between min-w-[100px]"
      >
        <span className={value ? 'text-gray-900' : 'text-gray-400'}>
          {value || placeholder}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ml-2 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute z-30 top-full left-0 mt-1 bg-white rounded-lg border border-gray-200 shadow-lg overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索"
                className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="max-h-48 overflow-y-auto py-1">
            {displayOptions.length === 0 ? (
              <div className="px-3 py-2 text-sm text-gray-500">无结果</div>
            ) : (
              displayOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => { onChange(opt); setIsOpen(false); setSearch('') }}
                  className="w-full px-3 py-2 text-sm text-left text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                >
                  {opt}
                  {value === opt && <Check className="w-4 h-4 text-blue-600" />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ============ 筛选区 ============
function FilterSection({ filters, onChange, onReset }) {
  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    // 级联重置
    if (key === 'customer') {
      newFilters.brand = ''
      newFilters.product = ''
      newFilters.project = ''
      newFilters.member = ''
    } else if (key === 'brand') {
      newFilters.product = ''
      newFilters.project = ''
      newFilters.member = ''
    } else if (key === 'product') {
      newFilters.project = ''
      newFilters.member = ''
    } else if (key === 'project') {
      newFilters.member = ''
    }
    onChange(newFilters)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 px-6 py-3 mb-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <SingleSelect options={['全部客户', '客户A', '客户B', '客户C', '客户D']} value={filters.customer} onChange={(v) => handleChange('customer', v === '全部客户' ? '' : v)} placeholder="全部客户" />
          <SingleSelect options={['全部品牌', '品牌X', '品牌Y', '品牌Z', '品牌W']} value={filters.brand} onChange={(v) => handleChange('brand', v === '全部品牌' ? '' : v)} placeholder="全部品牌" />
          <SingleSelect options={['全部产品', '产品A', '产品B', '产品C', '产品D']} value={filters.product} onChange={(v) => handleChange('product', v === '全部产品' ? '' : v)} placeholder="全部产品" />
          <SingleSelect options={['全部项目', '项目甲', '项目乙', '项目丙', '项目丁']} value={filters.project} onChange={(v) => handleChange('project', v === '全部项目' ? '' : v)} placeholder="全部项目" />
          <SingleSelect options={['全部成员', '成员A', '成员B', '成员C']} value={filters.member} onChange={(v) => handleChange('member', v === '全部成员' ? '' : v)} placeholder="全部成员" />

          {/* 文件类型 - 平铺样式 */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1 ml-2">
            {fileTypes.map(type => (
              <button
                key={type}
                onClick={() => handleChange('fileType', type)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  filters.fileType === type
                    ? 'bg-white text-blue-600 shadow-sm font-medium'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          重置
        </button>
      </div>
    </div>
  )
}

// ============ 核心数据卡片 ============
function StatCard({ title, value, subtitle, typeBreakdown, onClick, selectedType }) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div
      className="relative bg-white rounded-xl border border-gray-200 p-5 cursor-pointer hover:border-blue-300 hover:shadow-sm transition-all"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={onClick}
    >
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-xs text-gray-400">{subtitle}</p>

      {/* Hover 浮窗 */}
      {showTooltip && typeBreakdown && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-lg border border-gray-200 shadow-lg p-3 z-20 whitespace-nowrap">
          {selectedType && selectedType !== '全部' ? (
            // 单类型显示
            <div className="flex items-center gap-3 py-1">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: fileTypeColors[selectedType] }}></span>
              <span className="text-sm text-gray-600 w-12">{selectedType}</span>
              <span className="text-sm font-medium text-gray-900">{typeBreakdown[selectedType] || 0}</span>
            </div>
          ) : (
            // 全部类型显示
            <>
              <p className="text-xs text-gray-500 mb-2">各类型数量</p>
              {Object.entries(typeBreakdown).map(([type, count]) => (
                <div key={type} className="flex items-center gap-3 py-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: fileTypeColors[type] }}></span>
                  <span className="text-sm text-gray-600 w-12">{type}</span>
                  <span className="text-sm font-medium text-gray-900">{count}</span>
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  )
}

// ============ 趋势图 ============
function TrendChart({ data, selectedType }) {
  const [dateRange, setDateRange] = useState({ start: '2026-03-23', end: '2026-03-29' })
  const [hiddenTypes, setHiddenTypes] = useState([])
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, data: null })
  const types = ['文案', '素材', '成片', '图片', '视频']

  // 根据选中类型过滤要显示的线
  const visibleTypes = selectedType && selectedType !== '全部'
    ? [selectedType]
    : types.filter(t => !hiddenTypes.includes(t))

  // 根据时间范围过滤数据
  const filteredData = data.filter(d => {
    const dateNum = parseInt(d.date.replace('-', ''))
    const startNum = parseInt(dateRange.start.split('-').slice(1).join(''))
    const endNum = parseInt(dateRange.end.split('-').slice(1).join(''))
    return dateNum >= startNum && dateNum <= endNum
  })

  const maxValue = Math.max(...filteredData.flatMap(d => visibleTypes.map(t => d[t] || 0)))

  const toggleType = (type) => {
    setHiddenTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  const handlePointHover = (e, d) => {
    const rect = e.target.ownerSVGElement.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setTooltip({ visible: true, x, y, data: d })
  }

  const handlePointLeave = () => {
    setTooltip({ visible: false, x: 0, y: 0, data: null })
  }

  const quickRanges = [
    { label: '近7天', days: 7 },
    { label: '近15天', days: 15 },
    { label: '近30天', days: 30 },
  ]

  const setQuickRange = (days) => {
    const end = new Date('2026-03-29')
    const start = new Date(end)
    start.setDate(start.getDate() - days + 1)
    setDateRange({
      start: start.toISOString().split('T')[0],
      end: end.toISOString().split('T')[0]
    })
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">归档趋势</h3>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={dateRange.start}
            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <span className="text-gray-400">至</span>
          <input
            type="date"
            value={dateRange.end}
            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <div className="flex items-center gap-1 ml-2 border-l border-gray-200 pl-2">
            {quickRanges.map(range => (
              <button
                key={range.days}
                onClick={() => setQuickRange(range.days)}
                className="px-2 py-1.5 text-xs text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 图例 - 非全部时才显示图例切换 */}
      {(!selectedType || selectedType === '全部') && (
        <div className="flex items-center gap-4 mb-4">
          {types.map(type => (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={`flex items-center gap-1.5 text-sm transition-opacity ${hiddenTypes.includes(type) ? 'opacity-30' : ''}`}
            >
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: fileTypeColors[type] }}></span>
              <span className="text-gray-600">{type}</span>
            </button>
          ))}
        </div>
      )}

      {/* 图表 */}
      <div className="relative h-52">
        {/* Tooltip */}
        {tooltip.visible && tooltip.data && (
          <div
            className="absolute z-20 bg-gray-900 text-white rounded-lg px-3 py-2 text-xs pointer-events-none"
            style={{
              left: tooltip.x + 10,
              top: tooltip.y - 10,
              transform: 'translateY(-100%)'
            }}
          >
            <p className="font-medium mb-1.5">{tooltip.data.date}</p>
            {visibleTypes.map(type => (
              <div key={type} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: fileTypeColors[type] }}></span>
                <span className="text-gray-300">{type}</span>
                <span className="font-medium ml-1">{tooltip.data[type] || 0}</span>
              </div>
            ))}
          </div>
        )}
        {/* Y轴 */}
        <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col justify-between text-xs text-gray-400 py-2 text-right pr-2">
          <span>{maxValue}</span>
          <span>{Math.round(maxValue * 0.66)}</span>
          <span>{Math.round(maxValue * 0.33)}</span>
          <span>0</span>
        </div>

        {/* 图表区域 */}
        <div className="absolute left-12 right-0 top-2 bottom-8">
          {/* 网格线 */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="border-t border-gray-100"></div>
            ))}
          </div>

          {/* 折线图 */}
          <svg className="w-full h-full" viewBox="0 0 600 180" preserveAspectRatio="none">
            {visibleTypes.map(type => {
              const points = filteredData.map((d, i) => {
                const x = (i / Math.max(filteredData.length - 1, 1)) * 600
                const y = 170 - ((d[type] || 0) / maxValue) * 160
                return `${x},${y}`
              }).join(' ')
              return (
                <g key={type}>
                  <polyline
                    points={points}
                    fill="none"
                    stroke={fileTypeColors[type]}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {filteredData.map((d, i) => {
                    const x = (i / Math.max(filteredData.length - 1, 1)) * 600
                    const y = 170 - ((d[type] || 0) / maxValue) * 160
                    return (
                      <circle
                        key={`${type}-${i}`}
                        cx={x}
                        cy={y}
                        r="4"
                        fill={fileTypeColors[type]}
                        className="hover:r-6 transition-all cursor-pointer"
                        onMouseEnter={(e) => handlePointHover(e, d)}
                        onMouseLeave={handlePointLeave}
                      />
                    )
                  })}
                </g>
              )
            })}
          </svg>
        </div>

        {/* X轴 */}
        <div className="absolute left-12 right-0 bottom-0 flex justify-between text-xs text-gray-400">
          {filteredData.map(d => (
            <span key={d.date}>{d.date}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============ 环形图 ============
const donutColors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']

function DistributionCard({ title, data, visible, onItemClick }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  if (!visible) return null

  const total = data.reduce((sum, d) => sum + d.count, 0)
  const percentage = total > 0 ? (data[hoveredIndex]?.count / total) * 100 : 0

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="flex items-center gap-4">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="56" cy="56" r="44" fill="none" stroke="#E5E7EB" strokeWidth="10" />
            {(() => {
              let accumulatedPercentage = 0
              return data.map((item, index) => {
                const pct = item.count / total
                const dashArray = pct * 276.46
                const dashOffset = -accumulatedPercentage * 276.46
                accumulatedPercentage += pct
                return (
                  <circle
                    key={item.name}
                    cx="56"
                    cy="56"
                    r="44"
                    fill="none"
                    stroke={donutColors[index % donutColors.length]}
                    strokeWidth="10"
                    strokeDasharray={`${dashArray} 276.46`}
                    strokeDashoffset={dashOffset}
                    className="transition-all cursor-pointer"
                    style={{ opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.3 }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                )
              })
            })()}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            {hoveredIndex !== null ? (
              <div className="text-center">
                <span className="text-lg font-bold text-gray-900">{data[hoveredIndex]?.count}</span>
                <p className="text-xs text-gray-500">{Math.round(percentage)}%</p>
              </div>
            ) : (
              <span className="text-lg font-bold text-gray-900">{total}</span>
            )}
          </div>
        </div>
        <div className="flex-1 space-y-1.5">
          {data.map((item, index) => (
            <div
              key={item.name}
              className="flex items-center gap-2 cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => onItemClick(item)}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: donutColors[index % donutColors.length] }}></span>
              <span className="text-xs text-gray-600 flex-1 truncate">{item.name}</span>
              {item.creativeDirection && (
                <span className="text-xs text-gray-400 truncate max-w-[60px]">{item.creativeDirection}</span>
              )}
              <span className="text-xs font-medium text-gray-900 ml-1">{item.count}</span>
              <span className="text-xs text-gray-400 w-10 text-right">{Math.round(item.percentage)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DonutChart({ data }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const total = data.reduce((sum, d) => sum + d.count, 0)
  const percentage = total > 0 ? (data[hoveredIndex]?.count / total) * 100 : 0

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">文件类型分布</h3>
      <div className="flex items-center gap-4">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="56" cy="56" r="44" fill="none" stroke="#E5E7EB" strokeWidth="10" />
            {(() => {
              let accumulatedPercentage = 0
              return data.map((item, index) => {
                const pct = item.count / total
                const dashArray = pct * 276.46
                const dashOffset = -accumulatedPercentage * 276.46
                accumulatedPercentage += pct
                return (
                  <circle
                    key={item.name}
                    cx="56"
                    cy="56"
                    r="44"
                    fill="none"
                    stroke={fileTypeColors[item.name]}
                    strokeWidth="10"
                    strokeDasharray={`${dashArray} 276.46`}
                    strokeDashoffset={dashOffset}
                    className="transition-all cursor-pointer"
                    style={{ opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.3 }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                )
              })
            })()}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            {hoveredIndex !== null ? (
              <div className="text-center">
                <span className="text-lg font-bold text-gray-900">{data[hoveredIndex]?.count}</span>
                <p className="text-xs text-gray-500">{Math.round(percentage)}%</p>
              </div>
            ) : (
              <span className="text-lg font-bold text-gray-900">{total}</span>
            )}
          </div>
        </div>
        <div className="flex-1 space-y-1.5">
          {data.map((item, index) => (
            <div
              key={item.name}
              className="flex items-center gap-2 cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: fileTypeColors[item.name] }}></span>
              <span className="text-xs text-gray-600 flex-1">{item.name}</span>
              <span className="text-xs font-medium text-gray-900">{item.count}</span>
              <span className="text-xs text-gray-400 w-10 text-right">{Math.round(item.percentage)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============ 排行区 ============
function RankingCard({ title, data, visible, onItemClick, onViewMore }) {
  if (!visible) return null

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">{title} <span className="text-xs text-gray-400 font-normal">Top 前5</span></h3>
        <button
          onClick={onViewMore}
          className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
        >
          查看更多 <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <div className="space-y-2">
        {data.slice(0, 5).map((item) => (
          <div
            key={item.rank}
            className="flex items-center gap-3 py-2 px-2 -mx-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            onClick={() => onItemClick(item)}
          >
            <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-medium flex-shrink-0 ${
              item.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
              item.rank === 2 ? 'bg-gray-100 text-gray-500' :
              item.rank === 3 ? 'bg-orange-100 text-orange-600' :
              'bg-gray-50 text-gray-400'
            }`}>
              {item.rank}
            </span>
            <span className="flex-1 text-sm text-gray-900 hover:text-blue-600 truncate">
              <span className="inline-block w-10 text-xs text-blue-600 font-medium">Top{item.rank}</span>
              {item.name}
              {item.creativeDirection && (
                <span className="ml-2 text-xs text-gray-400">({item.creativeDirection})</span>
              )}
            </span>
            <span className="text-sm font-medium text-gray-900">{item.total}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ============ 抽屉 ============
function DetailDrawer({ title, visible, onClose, data }) {
  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/20" onClick={onClose}></div>
      <div className="relative w-[720px] bg-white shadow-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-6">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-gray-100">
                <th className="py-2 pr-4 text-left text-xs font-medium text-gray-500">排名</th>
                <th className="py-2 pr-4 text-left text-xs font-medium text-gray-500">名称</th>
                {data[0]?.creativeDirection && <th className="py-2 pr-4 text-left text-xs font-medium text-gray-500">所属创意方向</th>}
                <th className="py-2 pr-4 text-right text-xs font-medium text-gray-500">总数</th>
                <th className="py-2 pr-4 text-right text-xs font-medium text-gray-500">文案</th>
                <th className="py-2 pr-4 text-right text-xs font-medium text-gray-500">素材</th>
                <th className="py-2 pr-4 text-right text-xs font-medium text-gray-500">成片</th>
                <th className="py-2 pr-4 text-right text-xs font-medium text-gray-500">图片</th>
                <th className="py-2 text-right text-xs font-medium text-gray-500">视频</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.rank} className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer">
                  <td className="py-3 pr-4 text-sm text-gray-500">{item.rank}</td>
                  <td className="py-3 pr-4 text-sm font-medium text-gray-900">{item.name}</td>
                  {item.creativeDirection && <td className="py-3 pr-4 text-sm text-gray-500">{item.creativeDirection}</td>}
                  <td className="py-3 pr-4 text-sm font-medium text-gray-900 text-right">{item.total}</td>
                  <td className="py-3 pr-4 text-sm text-gray-500 text-right">{item.文案}</td>
                  <td className="py-3 pr-4 text-sm text-gray-500 text-right">{item.素材}</td>
                  <td className="py-3 pr-4 text-sm text-gray-500 text-right">{item.成片}</td>
                  <td className="py-3 pr-4 text-sm text-gray-500 text-right">{item.图片}</td>
                  <td className="py-3 text-sm text-gray-500 text-right">{item.视频}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ============ 主页面 ============
export default function MaterialOverview({ onNavigate }) {
  const [filters, setFilters] = useState({
    customer: '',
    brand: '',
    product: '',
    project: '',
    member: '',
    fileType: '全部',
  })
  const [drawer, setDrawer] = useState({ visible: false, title: '', data: [] })

  const handleReset = () => {
    setFilters({ customer: '', brand: '', product: '', project: '', member: '', fileType: '全部' })
  }

  // 分布区可见性 - 由所有上级筛选器共同决定
  // 客户分布：客户/品牌/产品/项目/成员任一选中则隐藏
  // 品牌分布：品牌/产品/项目/成员任一选中则隐藏
  // 产品分布：产品/项目/成员任一选中则隐藏
  // 项目分布：项目/成员任一选中则隐藏
  const showCustomer = !filters.customer && !filters.brand && !filters.product && !filters.project && !filters.member
  const showBrand = !filters.brand && !filters.product && !filters.project && !filters.member
  const showProduct = !filters.product && !filters.project && !filters.member
  const showProject = !filters.project && !filters.member

  // 是否选中特定文件类型
  const isTypeSelected = filters.fileType && filters.fileType !== '全部'

  // 根据文件类型过滤统计数据
  const { stats, trend, distributions, rankings } = mockData

  // 过滤后的统计数据
  const filteredStats = isTypeSelected
    ? {
        ...stats,
        total: stats.typeBreakdown[filters.fileType] || 0,
        today: Math.floor(stats.today * 0.2), // 模拟数据
        threeDays: Math.floor(stats.threeDays * 0.2),
        sevenDays: Math.floor(stats.sevenDays * 0.2),
        thirtyDays: Math.floor(stats.thirtyDays * 0.2),
        typeBreakdown: { [filters.fileType]: stats.typeBreakdown[filters.fileType] || 0 }
      }
    : stats

  // 过滤后的趋势数据
  const filteredTrend = trend.map(d => ({
    ...d,
    [filters.fileType]: isTypeSelected ? d[filters.fileType] : d[filters.fileType]
  }))

  // 过滤后的分布数据
  const getFilteredDistribution = (data) => {
    if (!isTypeSelected) return data
    // 模拟根据文件类型过滤分布数据
    return data.map(item => ({
      ...item,
      count: Math.floor(item.count * 0.2),
      percentage: 20
    }))
  }

  // 过滤后的排行数据
  const getFilteredRankings = (data) => {
    if (!isTypeSelected) return data
    return data.map(item => ({
      ...item,
      total: item[filters.fileType] || 0
    }))
  }

  // 判断文件类型分布是否显示
  const showFileTypeDistribution = !isTypeSelected

  return (
    <div className="space-y-6">
      {/* 筛选区 */}
      <FilterSection filters={filters} onChange={setFilters} onReset={handleReset} />

      {/* 核心数据卡片 */}
      <div className="grid grid-cols-5 gap-4">
        <StatCard title="总数" value={filteredStats.total} subtitle="当前筛选范围内累计" typeBreakdown={stats.typeBreakdown} selectedType={filters.fileType} onClick={() => onNavigate && onNavigate('素材查找')} />
        <StatCard title="今日归档" value={filteredStats.today} subtitle="今日归档文件总数" typeBreakdown={stats.typeBreakdown} selectedType={filters.fileType} onClick={() => onNavigate && onNavigate('素材查找')} />
        <StatCard title="近三日归档" value={filteredStats.threeDays} subtitle="最近3天归档总数" typeBreakdown={stats.typeBreakdown} selectedType={filters.fileType} onClick={() => onNavigate && onNavigate('素材查找')} />
        <StatCard title="近七日归档" value={filteredStats.sevenDays} subtitle="最近7天归档总数" typeBreakdown={stats.typeBreakdown} selectedType={filters.fileType} onClick={() => onNavigate && onNavigate('素材查找')} />
        <StatCard title="近30日归档" value={filteredStats.thirtyDays} subtitle="最近30天归档总数" typeBreakdown={stats.typeBreakdown} selectedType={filters.fileType} onClick={() => onNavigate && onNavigate('素材查找')} />
      </div>

      {/* 趋势图 - 根据选中类型显示 */}
      <TrendChart data={trend} selectedType={filters.fileType} />

      {/* 结构分布区 - 第一行 */}
      <div className="grid grid-cols-4 gap-4">
        <DistributionCard title="客户分布" data={getFilteredDistribution(distributions.customers)} visible={showCustomer} />
        <DistributionCard title="品牌分布" data={getFilteredDistribution(distributions.brands)} visible={showBrand} />
        <DistributionCard title="产品分布" data={getFilteredDistribution(distributions.products)} visible={showProduct} />
        <DistributionCard title="项目分布" data={getFilteredDistribution(distributions.projects)} visible={showProject} />
      </div>

      {/* 结构分布区 - 第二行 */}
      <div className="grid grid-cols-3 gap-4">
        <DistributionCard title="创意内容分布" data={getFilteredDistribution(distributions.creative)} visible={true} />
        {showFileTypeDistribution ? (
          <DonutChart data={distributions.fileTypes} />
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{fileTypeColors[filters.fileType] && '●'}</p>
              <p className="text-sm text-gray-500 mt-1">{filters.fileType}分布</p>
            </div>
          </div>
        )}
        <DistributionCard title="标签分布" data={distributions.tags} visible={true} />
      </div>

      {/* 重点排行区 */}
      <div className="grid grid-cols-2 gap-4">
        <RankingCard title="客户排行" data={getFilteredRankings(rankings.customers)} visible={showCustomer} onItemClick={() => onNavigate && onNavigate('素材查找')} onViewMore={() => setDrawer({ visible: true, title: '客户排行', data: getFilteredRankings(rankings.customers) })} />
        <RankingCard title="品牌排行" data={getFilteredRankings(rankings.brands)} visible={showBrand} onViewMore={() => setDrawer({ visible: true, title: '品牌排行', data: getFilteredRankings(rankings.brands) })} />
        <RankingCard title="产品排行" data={getFilteredRankings(rankings.products)} visible={showProduct} onViewMore={() => setDrawer({ visible: true, title: '产品排行', data: getFilteredRankings(rankings.products) })} />
        <RankingCard title="项目排行" data={getFilteredRankings(rankings.projects)} visible={showProject} onViewMore={() => setDrawer({ visible: true, title: '项目排行', data: getFilteredRankings(rankings.projects) })} />
        <RankingCard title="创意内容排行" data={getFilteredRankings(rankings.creative)} visible={true} onViewMore={() => setDrawer({ visible: true, title: '创意内容排行', data: getFilteredRankings(rankings.creative) })} />
        <RankingCard title="标签排行" data={getFilteredRankings(rankings.tags)} visible={true} onViewMore={() => setDrawer({ visible: true, title: '标签排行', data: getFilteredRankings(rankings.tags) })} />
      </div>

      {/* 详情抽屉 */}
      <DetailDrawer title={drawer.title} data={drawer.data} visible={drawer.visible} onClose={() => setDrawer({ visible: false, title: '', data: [] })} />
    </div>
  )
}
