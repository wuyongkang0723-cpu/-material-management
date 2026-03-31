import React, { useState } from 'react'
import {
  Search, Filter, X, ChevronDown, ChevronRight, RefreshCw,
  AlertTriangle, FileText, Image, Video, TrendingUp, Calendar,
  Eye, ExternalLink, Clock, Loader2, Tag, Briefcase, User,
  BarChart3, PieChart as PieChartIcon, ArrowUpDown, Check,
  ArrowLeft, LayoutGrid, List, ChevronLeft
} from 'lucide-react'

// ============ 模拟数据 ============
const mockCustomers = ['全部客户', '客户A', '客户B', '客户C']
const mockBrands = {
  '全部客户': ['全部品牌', '品牌X', '品牌Y', '品牌Z'],
  '客户A': ['全部品牌', '品牌X'],
  '客户B': ['全部品牌', '品牌Y'],
  '客户C': ['全部品牌', '品牌Z'],
}
const mockProducts = {
  '全部品牌': ['全部产品', '产品1', '产品2', '产品3', '产品4', '产品5'],
  '品牌X': ['全部产品', '产品1', '产品3'],
  '品牌Y': ['全部产品', '产品2', '产品5'],
  '品牌Z': ['全部产品', '产品4'],
}
const mockProjects = {
  '全部产品': ['全部项目', '项目甲', '项目乙', '项目丙', '项目丁'],
  '产品1': ['全部项目', '项目甲', '项目丁'],
  '产品2': ['全部项目', '项目乙', '项目甲'],
  '产品3': ['全部项目', '项目甲'],
  '产品4': ['全部项目', '项目丙'],
  '产品5': ['全部项目', '项目乙'],
}
const mockPlatforms = ['全部平台', '抖音', '快手', '小红书', 'B站', '微博']

// 卡审点数据
const mockAuditPoints = [
  {
    id: 'ap1',
    name: '文案违规',
    description: '广告法禁用词、绝对化用语、虚假宣传等违规文案问题',
    count: 156,
    hitMaterials: 89,
    projects: ['项目甲', '项目乙', '项目丁'],
    platforms: ['抖音', '快手', '小红书'],
    lastAppear: '2026-03-29 14:30',
    definition: '广告内容违反《广告法》相关规定，包含禁用词汇或绝对化表述',
    suggestion: '建议使用客观描述，避免绝对化用语，如"品质优良"改为"品质良好"',
    riskScenes: ['产品描述', '促销文案', '标题党', '代言人介绍'],
    alternatives: ['品质优良', '性价比高', '深受用户喜爱'],
    materials: [
      { id: 'm1', title: '产品A宣传片', platform: '抖音', time: '2026-03-28 10:00', cover: null },
      { id: 'm2', title: '促销海报', platform: '快手', time: '2026-03-27 15:20', cover: null },
      { id: 'm3', title: '活动文案', platform: '小红书', time: '2026-03-26 09:30', cover: null },
    ]
  },
  {
    id: 'ap2',
    name: '图片版权问题',
    description: '使用的图片存在版权风险，包括未授权素材、网红元素等',
    count: 98,
    hitMaterials: 67,
    projects: ['项目甲', '项目丙'],
    platforms: ['抖音', '小红书'],
    lastAppear: '2026-03-29 10:15',
    definition: '广告素材中使用的图片未取得合法授权或存在版权争议',
    suggestion: '建议使用正版授权素材或原创图片，避免使用网红、明星等元素',
    riskScenes: ['产品主图', '场景图', '背景图', '贴纸元素'],
    alternatives: ['原创设计', '正版图库', '自摄图片'],
    materials: [
      { id: 'm4', title: '场景宣传图', platform: '小红书', time: '2026-03-29 09:00', cover: null },
    ]
  },
  {
    id: 'ap3',
    name: '利用广告代言人作推荐',
    description: '广告中使用代言人进行推荐、证明，违反广告代言规定',
    count: 76,
    hitMaterials: 45,
    projects: ['项目乙'],
    platforms: ['抖音', '快手', 'B站'],
    lastAppear: '2026-03-28 16:45',
    definition: '在广告中利用代言人形象进行产品推荐或效果证明，违反广告代言法规',
    suggestion: '广告中不得使用代言人进行推荐证明，代言人本人也不得使用其名义为广告证明',
    riskScenes: ['代言人出镜', '口播推荐', '效果对比', '素人推荐'],
    alternatives: ['产品展示', '功能介绍', '用户真实反馈'],
    materials: [
      { id: 'm5', title: '代言人宣传视频', platform: '抖音', time: '2026-03-28 14:00', cover: null },
    ]
  },
  {
    id: 'ap4',
    name: '人士名义或形象作推荐',
    description: '以专业人士或普通消费者名义进行推荐证明',
    count: 65,
    hitMaterials: 38,
    projects: ['项目甲', '项目乙', '项目丁'],
    platforms: ['抖音', '快手'],
    lastAppear: '2026-03-28 11:20',
    definition: '以医生、专家、消费者等名义或形象为产品进行推荐证明',
    suggestion: '不得以专业人士或消费者名义为广告证明，如需展示效果应使用真实授权案例',
    riskScenes: ['专家背书', '消费者证言', '前后对比', '案例展示'],
    alternatives: ['产品功能展示', '客观数据说明'],
    materials: []
  },
  {
    id: 'ap5',
    name: '虚假宣传',
    description: '对产品功效、成分、产地等进行虚假或夸大宣传',
    count: 54,
    hitMaterials: 32,
    projects: ['项目丙'],
    platforms: ['小红书', '微博'],
    lastAppear: '2026-03-27 09:30',
    definition: '对产品功效、成分、产地等信息进行虚假或夸大表述',
    suggestion: '产品宣传应基于事实，避免夸大功效或虚假表述',
    riskScenes: ['功效宣传', '成分说明', '产地标注', '对比宣传'],
    alternatives: ['客观描述', '数据支撑', '合规表述'],
    materials: []
  },
  {
    id: 'ap6',
    name: '未成年人代言',
    description: '广告中使用未成年人形象进行代言或推荐',
    count: 32,
    hitMaterials: 21,
    projects: ['项目甲'],
    platforms: ['抖音'],
    lastAppear: '2026-03-26 14:00',
    definition: '广告中邀请未成年人或以未成年人形象进行产品代言推荐',
    suggestion: '食品、化妆品等广告不得使用未成年人代言',
    riskScenes: ['儿童出镜', '校服出镜', '动画角色'],
    alternatives: ['成人代言', '产品展示'],
    materials: []
  },
  {
    id: 'ap7',
    name: '医疗功效宣传',
    description: '普通化妆品/食品宣传医疗功效',
    count: 28,
    hitMaterials: 18,
    projects: ['项目乙', '项目丙'],
    platforms: ['小红书', '微博'],
    lastAppear: '2026-03-25 16:20',
    definition: '非特殊用途化妆品或普通食品宣传医疗功效或夸大产品功能',
    suggestion: '化妆品不得宣传医疗功效，食品不得宣传保健功能',
    riskScenes: ['护肤品宣传', '保健品宣传', '美容仪器'],
    alternatives: ['护肤功效描述', '产品成分说明'],
    materials: []
  },
  {
    id: 'ap8',
    name: '价格虚假标注',
    description: '广告中标注的价格与实际不符',
    count: 21,
    hitMaterials: 15,
    projects: ['项目甲', '项目乙'],
    platforms: ['抖音', '快手', '天猫'],
    lastAppear: '2026-03-24 11:00',
    definition: '广告中标注的价格信息与实际销售价格不符，或虚构原价',
    suggestion: '价格标注应真实准确，不得虚构原价或误导消费者',
    riskScenes: ['促销海报', '直播预告', '详情页价格'],
    alternatives: ['明确价格标注', '活动说明'],
    materials: []
  },
]

// 维度数据
const mockDimensionData = {
  customers: [
    { name: '客户A', auditPoints: 5, materials: 156, count: 289 },
    { name: '客户B', auditPoints: 4, materials: 134, count: 245 },
    { name: '客户C', auditPoints: 3, materials: 87, count: 156 },
  ],
  brands: [
    { name: '品牌X', auditPoints: 4, materials: 98, count: 178 },
    { name: '品牌Y', auditPoints: 4, materials: 112, count: 198 },
    { name: '品牌Z', auditPoints: 3, materials: 65, count: 112 },
  ],
  products: [
    { name: '产品1', auditPoints: 3, materials: 78, count: 145 },
    { name: '产品2', auditPoints: 3, materials: 65, count: 120 },
    { name: '产品3', auditPoints: 2, materials: 54, count: 89 },
    { name: '产品4', auditPoints: 2, materials: 43, count: 76 },
    { name: '产品5', auditPoints: 1, materials: 36, count: 58 },
  ],
  projects: [
    { name: '项目甲', auditPoints: 5, materials: 87, count: 156 },
    { name: '项目乙', auditPoints: 4, materials: 76, count: 134 },
    { name: '项目丙', auditPoints: 3, materials: 54, count: 98 },
    { name: '项目丁', auditPoints: 2, materials: 43, count: 76 },
  ],
}

// 趋势数据
const mockTrendData = {
  dates: ['03-23', '03-24', '03-25', '03-26', '03-27', '03-28', '03-29'],
  points: {
    'ap1': [18, 22, 25, 20, 24, 28, 19],
    'ap2': [12, 15, 14, 16, 13, 15, 13],
    'ap3': [8, 10, 12, 9, 11, 14, 12],
    'ap4': [6, 8, 9, 7, 10, 12, 13],
    'ap5': [5, 6, 8, 7, 9, 10, 9],
  }
}

// ============ 工具函数 ============
const getVisibleDistributions = (filters) => {
  const distributions = []
  if (!filters.customer || filters.customer === '全部客户') {
    distributions.push('customers')
  }
  if (!filters.brand || filters.brand === '全部品牌') {
    distributions.push('brands')
  }
  if (!filters.product || filters.product === '全部产品') {
    distributions.push('products')
  }
  if (!filters.project || filters.project === '全部项目') {
    distributions.push('projects')
  }
  return distributions
}

// ============ 组件 ============

// 下拉选择器
function Select({ value, options, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:bg-gray-50 min-w-[120px] justify-between"
      >
        <span className={value && value !== '全部' && value !== '全部客户' && value !== '全部品牌' && value !== '全部产品' && value !== '全部项目' ? 'text-gray-900' : 'text-gray-500'}>
          {value}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 w-full bg-white rounded-lg border border-gray-200 shadow-lg z-20 py-1 max-h-60 overflow-auto">
            {options.map(opt => (
              <button
                key={opt}
                onClick={() => {
                  onChange(opt)
                  setIsOpen(false)
                }}
                className={`w-full px-3 py-2 text-sm text-left hover:bg-gray-50 ${value === opt ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// 指标卡片
function MetricCard({ title, value, subtitle }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  )
}

// 环形图
function DonutChart({ data, onSelect }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  let currentAngle = 0
  const colors = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981']

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32 flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {data.map((item, index) => {
            const angle = (item.value / total) * 360
            const startAngle = currentAngle
            currentAngle += angle
            const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180)
            const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180)
            const x2 = 50 + 40 * Math.cos(((startAngle + angle) * Math.PI) / 180)
            const y2 = 50 + 40 * Math.sin(((startAngle + angle) * Math.PI) / 180)
            const largeArc = angle > 180 ? 1 : 0
            return (
              <path
                key={item.id}
                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={colors[index]}
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => onSelect && onSelect(item.id)}
              />
            )
          })}
          <circle cx="50" cy="50" r="25" fill="white" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">{total}</p>
            <p className="text-xs text-gray-500">总计</p>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {data.map((item, index) => (
          <div
            key={item.id}
            onClick={() => onSelect && onSelect(item.id)}
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[index] }} />
            <span className="text-sm text-gray-700 flex-1 truncate">{item.name}</span>
            <span className="text-sm text-gray-500">{item.value}次</span>
            <span className="text-xs text-gray-400">({((item.value / total) * 100).toFixed(1)}%)</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// 折线图
function LineChart({ data, dates }) {
  const maxVal = Math.max(...Object.values(data).flat())
  const colors = ['#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981']
  const names = ['文案违规', '图片版权', '代言人', '人士名义', '虚假宣传']
  const [hiddenLines, setHiddenLines] = useState([])
  const [hoverIndex, setHoverIndex] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  const toggleLine = (index) => {
    setHiddenLines(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    )
  }

  const handleMouseMove = (e, index) => {
    const rect = e.currentTarget.closest('svg').getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setHoverIndex(index)
    setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div className="h-48 relative">
      <svg viewBox="0 0 700 180" className="w-full h-full">
        {/* Y轴网格线 */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <line
            key={i}
            x1="40"
            y1={20 + ratio * 140}
            x2="680"
            y2={20 + ratio * 140}
            stroke="#E5E7EB"
            strokeDasharray="4 4"
          />
        ))}
        {/* X轴 */}
        <line x1="40" y1="160" x2="680" y2="160" stroke="#E5E7EB" />

        {/* 数据线 */}
        {Object.entries(data).map(([key, values], lineIndex) => {
          if (hiddenLines.includes(lineIndex)) return null
          const points = values.map((val, i) => {
            const x = 40 + (i / (values.length - 1)) * 640
            const y = 20 + (1 - val / maxVal) * 140
            return `${x},${y}`
          }).join(' ')
          return (
            <polyline
              key={key}
              points={points}
              fill="none"
              stroke={colors[lineIndex]}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )
        })}

        {/* 悬停区域 */}
        {dates.map((date, i) => (
          <rect
            key={date}
            x={40 + (i / (dates.length - 1)) * 640 - 32}
            y="20"
            width="64"
            height="140"
            fill="transparent"
            onMouseMove={(e) => handleMouseMove(e, i)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}

        {/* 悬停指示线 */}
        {hoverIndex !== null && (
          <line
            x1={40 + (hoverIndex / (dates.length - 1)) * 640}
            y1="20"
            x2={40 + (hoverIndex / (dates.length - 1)) * 640}
            y2="160"
            stroke="#9CA3AF"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        )}

        {/* X轴标签 */}
        {dates.map((date, i) => (
          <text
            key={date}
            x={40 + (i / (dates.length - 1)) * 640}
            y="178"
            textAnchor="middle"
            className="text-xs fill-gray-500"
          >
            {date}
          </text>
        ))}
      </svg>

      {/* 悬停提示框 */}
      {hoverIndex !== null && (
        <div
          className="absolute z-10 bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs pointer-events-none"
          style={{
            left: tooltipPos.x + 10,
            top: tooltipPos.y - 80,
          }}
        >
          <p className="font-medium text-gray-700 mb-2">{dates[hoverIndex]}</p>
          {Object.entries(data).map(([key, values], lineIndex) => (
            <div key={key} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors[lineIndex] }} />
              <span className="text-gray-600">{names[lineIndex]}:</span>
              <span className="font-medium text-gray-900">{values[hoverIndex]}次</span>
            </div>
          ))}
        </div>
      )}

      {/* 图例 */}
      <div className="absolute top-0 right-0 flex flex-wrap gap-3">
        {Object.keys(data).map((key, i) => (
          <button
            key={key}
            onClick={() => toggleLine(i)}
            className={`flex items-center gap-1 text-xs transition-opacity ${hiddenLines.includes(i) ? 'opacity-40' : ''}`}
          >
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i] }} />
            <span className="text-gray-600">{names[i]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

// 维度概览卡片
function DimensionCard({ data, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-4 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-medium text-gray-900">{data.name}</h4>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-gray-500">卡审点</p>
          <p className="text-lg font-semibold text-gray-900">{data.auditPoints}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">素材数</p>
          <p className="text-lg font-semibold text-gray-900">{data.materials}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">卡审次数</p>
          <p className="text-lg font-semibold text-gray-900">{data.count}</p>
        </div>
      </div>
    </div>
  )
}

// 排行榜组件
function DimensionRanking({ data, title, onClick }) {
  const [sortField, setSortField] = useState('auditPoints')
  const [sortOrder, setSortOrder] = useState('desc')

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  const sortedData = [...data].sort((a, b) => {
    const aVal = a[sortField]
    const bVal = b[sortField]
    return sortOrder === 'desc' ? bVal - aVal : aVal - bVal
  })

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      </div>
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">排名</th>
            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">名称</th>
            <th
              className="px-4 py-2 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-100"
              onClick={() => handleSort('auditPoints')}
            >
              <div className="flex items-center gap-1">
                卡审点
                {sortField === 'auditPoints' && (sortOrder === 'desc' ? '↓' : '↑')}
              </div>
            </th>
            <th
              className="px-4 py-2 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-100"
              onClick={() => handleSort('materials')}
            >
              <div className="flex items-center gap-1">
                卡审素材数
                {sortField === 'materials' && (sortOrder === 'desc' ? '↓' : '↑')}
              </div>
            </th>
            <th
              className="px-4 py-2 text-left text-xs font-medium text-gray-500 cursor-pointer hover:bg-gray-100"
              onClick={() => handleSort('count')}
            >
              <div className="flex items-center gap-1">
                卡审次数
                {sortField === 'count' && (sortOrder === 'desc' ? '↓' : '↑')}
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sortedData.map((item, index) => (
            <tr
              key={item.name}
              onClick={() => onClick(item)}
              className="cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <td className="px-4 py-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium inline-flex ${
                  index === 0 ? 'bg-yellow-100 text-yellow-700' :
                  index === 1 ? 'bg-gray-200 text-gray-600' :
                  index === 2 ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-500'
                }`}>
                  {index + 1}
                </span>
              </td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.name}</td>
              <td className="px-4 py-3 text-sm text-gray-600">{item.auditPoints}</td>
              <td className="px-4 py-3 text-sm text-gray-600">{item.materials}</td>
              <td className="px-4 py-3 text-sm text-gray-600">{item.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// 素材卡片
function MaterialCard({ material }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-2 flex items-center justify-center">
        <Image className="w-8 h-8 text-gray-400" />
      </div>
      <p className="text-sm font-medium text-gray-900 truncate mb-1">{material.title}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-600 rounded">{material.platform}</span>
        <span className="text-xs text-gray-400">{material.time}</span>
      </div>
    </div>
  )
}

// 素材列表项
function MaterialListItem({ material }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
      <div className="w-16 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded flex items-center justify-center flex-shrink-0">
        <Image className="w-6 h-6 text-gray-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{material.title}</p>
        <p className="text-xs text-gray-500">{material.time}</p>
      </div>
      <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-600 rounded flex-shrink-0">{material.platform}</span>
    </div>
  )
}

// ============ 维度详情抽屉 ============
function DimensionDrawer({ type, data, onClose, auditPoints }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [materialViewMode, setMaterialViewMode] = useState('card') // card / list
  const [sortField, setSortField] = useState('count')
  const [sortOrder, setSortOrder] = useState('desc')

  if (!data) return null

  const titles = {
    customers: '客户详情',
    brands: '品牌详情',
    products: '产品详情',
    projects: '项目详情',
  }

  const typeLabels = {
    customers: '客户',
    brands: '品牌',
    products: '产品',
    projects: '项目',
  }

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  const sortedAuditPoints = [...auditPoints].sort((a, b) => {
    const aVal = sortField === 'count' ? a.count : a.hitMaterials
    const bVal = sortField === 'count' ? b.count : b.hitMaterials
    return sortOrder === 'desc' ? bVal - aVal : aVal - bVal
  })

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 */}
        <div className="flex-shrink-0 flex items-center gap-3 px-6 py-4 border-b border-gray-200 bg-white">
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{data.name}</h3>
            <p className="text-sm text-gray-500">{titles[type]}</p>
          </div>
        </div>

        {/* 页签 */}
        <div className="flex-shrink-0 px-6 border-b border-gray-200 bg-white">
          <div className="flex gap-6">
            {['overview', 'auditPoints', 'materials'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'overview' && '卡审概览'}
                {tab === 'auditPoints' && '卡审点'}
                {tab === 'materials' && '卡审素材'}
              </button>
            ))}
          </div>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-auto p-6">
          {/* 卡审概览 */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 指标 */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">卡审点总数</p>
                  <p className="text-2xl font-semibold text-gray-900">{data.auditPoints}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">卡审素材数</p>
                  <p className="text-2xl font-semibold text-gray-900">{data.materials}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">卡审次数</p>
                  <p className="text-2xl font-semibold text-gray-900">{data.count}</p>
                </div>
              </div>

              {/* 卡审点分析 */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">卡审点分析</h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.name}共发现{sortedAuditPoints.length}个卡审点，累计造成{data.count}次卡审，影响{data.materials}个素材。
                    {sortedAuditPoints.length > 0 && `其中「${sortedAuditPoints[0].name}」最为突出，共发生${sortedAuditPoints[0].count}次，占总卡审次数的${Math.round(sortedAuditPoints[0].count / data.count * 100)}%。`}
                    {sortedAuditPoints.length > 1 && `其次为「${sortedAuditPoints[1].name}」，发生${sortedAuditPoints[1].count}次。`}
                    建议重点关注前两个卡审点，加强相关内容的审核和预防措施。
                  </p>
                </div>
              </div>

              {/* 修改建议 */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">修改建议</h4>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    建议加强对{typeLabels[type]}「{data.name}」下素材的预审力度，重点关注文案合规性和图片版权问题。
                    当前最高频卡审点为「{sortedAuditPoints[0]?.name}」，建议优先进行专项培训。
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 卡审点 */}
          {activeTab === 'auditPoints' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span
                    onClick={() => handleSort('count')}
                    className={`text-sm cursor-pointer ${sortField === 'count' ? 'text-blue-600' : 'text-gray-500'}`}
                  >
                    按卡审次数 {sortField === 'count' && (sortOrder === 'desc' ? '↓' : '↑')}
                  </span>
                  <span
                    onClick={() => handleSort('hitMaterials')}
                    className={`text-sm cursor-pointer ${sortField === 'hitMaterials' ? 'text-blue-600' : 'text-gray-500'}`}
                  >
                    按素材数 {sortField === 'hitMaterials' && (sortOrder === 'desc' ? '↓' : '↑')}
                  </span>
                </div>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">卡审点名称</th>
                    <th className="text-left py-2 text-xs font-medium text-gray-500 uppercase">涉及平台</th>
                    <th className="text-right py-2 text-xs font-medium text-gray-500 uppercase">素材数</th>
                    <th className="text-right py-2 text-xs font-medium text-gray-500 uppercase">次数</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedAuditPoints.map(point => (
                    <tr key={point.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3">
                        <button className="text-sm text-blue-600 hover:underline">{point.name}</button>
                      </td>
                      <td className="py-3">
                        <div className="flex flex-wrap gap-1">
                          {point.platforms.slice(0, 2).map(p => (
                            <span key={p} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{p}</span>
                          ))}
                          {point.platforms.length > 2 && (
                            <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">+{point.platforms.length - 2}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 text-right text-sm text-gray-900">{point.hitMaterials}</td>
                      <td className="py-3 text-right text-sm text-gray-900">{point.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 卡审素材 */}
          {activeTab === 'materials' && (
            <div>
              <div className="flex items-center justify-end mb-4">
                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setMaterialViewMode('card')}
                    className={`p-1.5 rounded ${materialViewMode === 'card' ? 'bg-white shadow' : ''}`}
                  >
                    <LayoutGrid className="w-4 h-4 text-gray-500" />
                  </button>
                  <button
                    onClick={() => setMaterialViewMode('list')}
                    className={`p-1.5 rounded ${materialViewMode === 'list' ? 'bg-white shadow' : ''}`}
                  >
                    <List className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>
              {materialViewMode === 'card' ? (
                <div className="grid grid-cols-2 gap-3">
                  {sortedAuditPoints.flatMap(p => p.materials).filter(m => m).map(material => (
                    <MaterialCard key={material.id} material={material} />
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {sortedAuditPoints.flatMap(p => p.materials).filter(m => m).map(material => (
                    <MaterialListItem key={material.id} material={material} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ============ 卡审点详情抽屉 ============
function AuditPointDrawer({ auditPoint, onClose }) {
  const [drawerTab, setDrawerTab] = useState('detail') // detail | records | materials

  if (!auditPoint) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 */}
        <div className="flex-shrink-0 flex items-center gap-3 px-6 py-4 border-b border-gray-200 bg-white">
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{auditPoint.name}</h3>
            <p className="text-sm text-gray-500">卡审点详情</p>
          </div>
        </div>

        {/* Tab切换 */}
        <div className="flex-shrink-0 px-6 border-b border-gray-200 bg-white">
          <div className="flex gap-6">
            <button
              onClick={() => setDrawerTab('detail')}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                drawerTab === 'detail' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              详情
            </button>
            <button
              onClick={() => setDrawerTab('records')}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                drawerTab === 'records' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              卡审记录
            </button>
            <button
              onClick={() => setDrawerTab('materials')}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                drawerTab === 'materials' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              卡审素材
            </button>
          </div>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-auto p-6">
          {/* 第一页：详情 */}
          {drawerTab === 'detail' && (
            <div className="space-y-6">
              {/* 顶部指标 */}
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">管理项目数</p>
                  <p className="text-2xl font-semibold text-gray-900">{auditPoint.projects?.length || 0}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">卡审素材数</p>
                  <p className="text-2xl font-semibold text-gray-900">{auditPoint.hitMaterials}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">卡审次数</p>
                  <p className="text-2xl font-semibold text-gray-900">{auditPoint.count}</p>
                </div>
              </div>

              {/* 问题总结 */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-gray-900">问题总结</h4>

                <div>
                  <p className="text-xs text-gray-500 mb-1">问题定义</p>
                  <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg">{auditPoint.definition}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">审核建议</p>
                  <p className="text-sm text-gray-700">{auditPoint.suggestion}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">高频触发场景</p>
                  <div className="flex flex-wrap gap-2">
                    {auditPoint.riskScenes.map(scene => (
                      <span key={scene} className="px-3 py-1 text-xs bg-orange-50 text-orange-600 rounded-full">{scene}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">涉及媒体</p>
                  <div className="flex flex-wrap gap-2">
                    {auditPoint.platforms.map(platform => (
                      <span key={platform} className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">{platform}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">修改建议</p>
                  <div className="flex flex-wrap gap-2">
                    {auditPoint.alternatives.map(alt => (
                      <span key={alt} className="px-3 py-1 text-xs bg-green-50 text-green-600 rounded-full">{alt}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 第二页：卡审记录 */}
          {drawerTab === 'records' && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-gray-900">卡审记录</h4>
              <div className="space-y-3">
                {auditPoint.materials?.map((material, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-600 rounded">{material.platform}</span>
                      <span className="text-xs text-gray-400">{material.time}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">广告账户：</span>
                        <span className="text-gray-700">账户{material.id?.slice(-1) || 'A'}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">素材ID：</span>
                        <span className="text-gray-700">{material.id || `M${1000 + idx}`}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 truncate">{material.title}</p>
                  </div>
                )) || (
                  <div className="text-center py-8 text-gray-400">暂无卡审记录</div>
                )}
              </div>
            </div>
          )}

          {/* 第三页：卡审素材 */}
          {drawerTab === 'materials' && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-gray-900">卡审素材</h4>
              {auditPoint.materials && auditPoint.materials.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {auditPoint.materials.map(material => (
                    <MaterialCard key={material.id} material={material} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">暂无素材</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ============ 主页面 ============
export default function AuditSummary() {
  // 筛选状态
  const [filters, setFilters] = useState({
    customer: '全部客户',
    brand: '全部品牌',
    product: '全部产品',
    project: '全部项目',
    platform: '全部平台',
    timeRange: '近7天',
  })

  // 卡审点数据
  const [auditPoints] = useState(mockAuditPoints)

  // 详情抽屉状态
  const [dimensionDrawer, setDimensionDrawer] = useState(null) // { type, data }
  const [auditPointDrawer, setAuditPointDrawer] = useState(null)

  // 下拉选项联动
  const brandOptions = mockBrands[filters.customer] || ['全部品牌']
  const productOptions = mockProducts[filters.brand] || ['全部产品']
  const projectOptions = mockProjects[filters.product] || ['全部项目']

  // 重置下级筛选
  const handleCustomerChange = (value) => {
    setFilters(prev => ({
      ...prev,
      customer: value,
      brand: '全部品牌',
      product: '全部产品',
      project: '全部项目',
    }))
  }

  const handleBrandChange = (value) => {
    setFilters(prev => ({
      ...prev,
      brand: value,
      product: '全部产品',
      project: '全部项目',
    }))
  }

  const handleProductChange = (value) => {
    setFilters(prev => ({
      ...prev,
      product: value,
      project: '全部项目',
    }))
  }

  // 概览数据
  const overviewData = {
    totalPoints: auditPoints.length,
    hitMaterials: auditPoints.reduce((sum, ap) => sum + ap.hitMaterials, 0),
    totalCount: auditPoints.reduce((sum, ap) => sum + ap.count, 0),
  }

  // Top5 分布数据
  const top5Distribution = auditPoints
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
    .map(ap => ({ id: ap.id, name: ap.name, value: ap.count }))

  // 可见分布
  const visibleDistributions = getVisibleDistributions(filters)

  // 列表排序
  const [sortField, setSortField] = useState('count')
  const [sortOrder, setSortOrder] = useState('desc')

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  const sortedAuditPoints = [...auditPoints].sort((a, b) => {
    let aVal, bVal
    if (sortField === 'count') {
      aVal = a.count
      bVal = b.count
    } else if (sortField === 'hitMaterials') {
      aVal = a.hitMaterials
      bVal = b.hitMaterials
    } else {
      aVal = new Date(a.lastAppear)
      bVal = new Date(b.lastAppear)
    }
    return sortOrder === 'desc' ? bVal - aVal : aVal - bVal
  })

  // 获取维度数据
  const getDimensionData = (type, name) => {
    return mockDimensionData[type].find(d => d.name === name)
  }

  return (
    <div className="space-y-4">
      {/* ========== 顶部筛选区 ========== */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center gap-4 flex-wrap">
          {/* 客户 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">客户</span>
            <Select
              value={filters.customer}
              options={mockCustomers}
              onChange={handleCustomerChange}
            />
          </div>

          {/* 品牌 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">品牌</span>
            <Select
              value={filters.brand}
              options={brandOptions}
              onChange={handleBrandChange}
            />
          </div>

          {/* 产品 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">产品</span>
            <Select
              value={filters.product}
              options={productOptions}
              onChange={handleProductChange}
            />
          </div>

          {/* 项目 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">项目</span>
            <Select
              value={filters.project}
              options={projectOptions}
              onChange={(v) => setFilters(prev => ({ ...prev, project: v }))}
            />
          </div>

          {/* 分割线 */}
          <div className="w-px h-6 bg-gray-200" />

          {/* 媒体平台 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">平台</span>
            <Select
              value={filters.platform}
              options={mockPlatforms}
              onChange={(v) => setFilters(prev => ({ ...prev, platform: v }))}
            />
          </div>

          {/* 时间范围 */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">时间</span>
            <Select
              value={filters.timeRange}
              options={['昨天', '近7天', '近14天', '近30天', '自定义']}
              onChange={(v) => setFilters(prev => ({ ...prev, timeRange: v }))}
            />
          </div>

          <div className="flex-1" />

          {/* 刷新按钮 */}
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ========== 核心概览区 ========== */}
      <div className="grid grid-cols-3 gap-4">
        <MetricCard title="卡审点总数" value={overviewData.totalPoints} subtitle="去重卡审点数量" />
        <MetricCard title="卡审素材数" value={overviewData.hitMaterials} subtitle="命中卡审点素材数" />
        <MetricCard title="卡审次数" value={overviewData.totalCount} subtitle="累计卡审次数" />
      </div>

      {/* ========== 趋势分析区 ========== */}
      <div className="grid grid-cols-2 gap-4">
        {/* 左：Top分布 */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">卡审点 Top 分布</h3>
          <DonutChart
            data={top5Distribution}
            onSelect={(id) => {
              const ap = auditPoints.find(a => a.id === id)
              if (ap) setAuditPointDrawer(ap)
            }}
          />
        </div>

        {/* 右：趋势图 */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">卡审点趋势</h3>
            <span className="text-xs text-gray-500">{filters.timeRange}</span>
          </div>
          <LineChart data={mockTrendData.points} dates={mockTrendData.dates} />
        </div>
      </div>

      {/* ========== 业务分布区 ========== */}
      {visibleDistributions.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          {visibleDistributions.map(dist => (
            <DimensionRanking
              key={dist}
              data={mockDimensionData[dist]}
              title={dist === 'customers' ? '客户分布' : dist === 'brands' ? '品牌分布' : dist === 'products' ? '产品分布' : '项目分布'}
              onClick={(item) => setDimensionDrawer({ type: dist, data: item })}
            />
          ))}
        </div>
      )}

      {/* ========== 卡审点列表区 ========== */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900">全部卡审点</h3>
        </div>
        <div className="overflow-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">卡审点名称</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">简介</th>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('count')}
                >
                  <div className="flex items-center gap-1">
                    卡审次数
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('hitMaterials')}
                >
                  <div className="flex items-center gap-1">
                    素材数
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">涉及项目</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">涉及媒体</th>
                <th
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('lastAppear')}
                >
                  <div className="flex items-center gap-1">
                    最近出现
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedAuditPoints.map(point => (
                <tr key={point.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setAuditPointDrawer(point)}
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      {point.name}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-gray-600 truncate max-w-xs block" title={point.description}>
                      {point.description}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">{point.count}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{point.hitMaterials}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {point.projects.slice(0, 1).map(p => (
                        <span key={p} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{p}</span>
                      ))}
                      {point.projects.length > 1 && (
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">+{point.projects.length - 1}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {point.platforms.slice(0, 2).map(p => (
                        <span key={p} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded">{p}</span>
                      ))}
                      {point.platforms.length > 2 && (
                        <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded">+{point.platforms.length - 2}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{point.lastAppear}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ========== 维度详情抽屉 ========== */}
      <DimensionDrawer
        type={dimensionDrawer?.type}
        data={dimensionDrawer?.data}
        onClose={() => setDimensionDrawer(null)}
        auditPoints={auditPoints}
      />

      {/* ========== 卡审点详情抽屉 ========== */}
      <AuditPointDrawer
        auditPoint={auditPointDrawer}
        onClose={() => setAuditPointDrawer(null)}
      />
    </div>
  )
}
