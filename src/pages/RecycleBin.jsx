import React, { useState, useEffect } from 'react'
import {
  Search, Trash2, RotateCcw, X, Check, ChevronDown,
  File, FileText, Image, Video, Briefcase, AlertTriangle,
  ExternalLink, Eye, Calendar, User, FolderOpen, Tag,
  ChevronRight, Loader2, RefreshCw, Play, Star,
  ChevronRight as ChevronRightIcon, Filter, ArrowUpDown,
  SlidersHorizontal, Plus as PlusIcon, Minus
} from 'lucide-react'

// ============ 模拟数据 ============
const mockProjects = [
  { id: 'proj1', name: '春节营销项目', recycleCount: 5 },
  { id: 'proj2', name: '新品发布项目', recycleCount: 2 },
  { id: 'proj3', name: '夏季活动项目', recycleCount: 0 },
  { id: 'proj4', name: '品牌升级项目', recycleCount: 8 },
]

const mockRecycleMaterials = {
  'proj1': [
    { id: 'rm1', name: '春节促销海报.png', type: '图片', fileId: 'R001', format: 'PNG', size: '12.5MB', deletedBy: '张三', deletedTime: '2026-03-25 14:30', originalLocation: '春节营销项目 / 共享素材 / 视觉物料', width: '3840 × 2160', height: 2160, tags: ['春节', '促销'], notes: '春节主视觉海报', rating: 5, downloads: 23, views: 156, uploader: '张三', createTime: '2026-03-01 09:00', project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: '3840 × 2160', duration: null, originalName: '春节促销海报.png', quoteCount: 3, folders: [{id: 'fs1', name: '共享素材'}], annotations: [] },
    { id: 'rm2', name: '新年活动方案.docx', type: '文案', fileId: 'R002', format: 'DOCX', size: '2.8MB', deletedBy: '李四', deletedTime: '2026-03-24 10:15', originalLocation: '春节营销项目 / 我的文件 / 活动方案', tags: ['活动', '方案'], notes: '新年活动策划案', rating: 4, downloads: 8, views: 45, uploader: '李四', createTime: '2026-02-20 11:00', project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, duration: null, originalName: '新年活动方案.docx', quoteCount: 1, folders: [{id: 'f1', name: '活动方案'}], annotations: [] },
    { id: 'rm3', name: '产品宣传片.mp4', type: '视频', fileId: 'R003', format: 'MP4', size: '256.3MB', deletedBy: '王五', deletedTime: '2026-03-23 16:45', originalLocation: '春节营销项目 / 共享素材 / 视频资料', tags: ['产品', '视频'], notes: '产品宣传片v2', rating: 5, downloads: 15, views: 89, uploader: '王五', createTime: '2026-02-15 14:00', project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: '1920 × 1080', duration: '00:03:45', originalName: '产品宣传片.mp4', quoteCount: 2, folders: [{id: 'fs1', name: '视频资料'}], annotations: [{id: 1, time: '00:01:30', content: '开头需要调整', user: '李四', createTime: '2026-02-18 10:30'}] },
    { id: 'rm4', name: '红包封面素材.zip', type: '素材', fileId: 'R004', format: 'ZIP', size: '45.2MB', deletedBy: '张三', deletedTime: '2026-03-22 09:20', originalLocation: '春节营销项目 / 我的文件 / 红包素材', tags: ['红包', '素材'], notes: '', rating: 3, downloads: 5, views: 32, uploader: '张三', createTime: '2026-02-10 08:00', project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, duration: null, originalName: '红包封面素材.zip', quoteCount: 0, folders: [{id: 'f2', name: '红包素材'}], annotations: [] },
    { id: 'rm5', name: '春节文案参考.pdf', type: '文案', fileId: 'R005', format: 'PDF', size: '5.6MB', deletedBy: '李四', deletedTime: '2026-03-20 11:00', originalLocation: '春节营销项目 / 我的文件 / 文案库', tags: ['文案', '参考'], notes: '收集的春节文案参考', rating: 2, downloads: 2, views: 18, uploader: '李四', createTime: '2026-01-25 15:00', project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, duration: null, originalName: '春节文案参考.pdf', quoteCount: 0, folders: [{id: 'f3', name: '文案库'}], annotations: [] },
  ],
  'proj2': [
    { id: 'rm6', name: '发布会预告视频.mp4', type: '视频', fileId: 'R006', format: 'MP4', size: '89.5MB', deletedBy: '赵六', deletedTime: '2026-03-26 15:30', originalLocation: '新品发布项目 / 共享素材 / 预告片', tags: ['发布', '预告'], notes: '发布会预告视频', rating: 4, downloads: 12, views: 67, uploader: '赵六', createTime: '2026-03-15 10:00', project: '新品发布项目', product: '产品B', brand: '品牌Y', customer: '客户B', dimensions: '1920 × 1080', duration: '00:01:20', originalName: '发布会预告视频.mp4', quoteCount: 1, folders: [{id: 'fs2', name: '预告片'}], annotations: [] },
    { id: 'rm7', name: '产品参数表.xlsx', type: '素材', fileId: 'R007', format: 'XLSX', size: '1.2MB', deletedBy: '赵六', deletedTime: '2026-03-25 08:45', originalLocation: '新品发布项目 / 我的文件 / 产品资料', tags: ['参数', '产品'], notes: '新品发布会参数表', rating: 5, downloads: 28, views: 134, uploader: '赵六', createTime: '2026-03-10 09:00', project: '新品发布项目', product: '产品B', brand: '品牌Y', customer: '客户B', dimensions: null, duration: null, originalName: '产品参数表.xlsx', quoteCount: 5, folders: [{id: 'f4', name: '产品资料'}], annotations: [] },
  ],
  'proj3': [],
  'proj4': [
    { id: 'rm8', name: '品牌LOGO设计.ai', type: '图片', fileId: 'R008', format: 'AI', size: '8.9MB', deletedBy: '孙七', deletedTime: '2026-03-27 10:00', originalLocation: '品牌升级项目 / 共享素材 / 设计源文件', tags: ['品牌', 'LOGO'], notes: '品牌升级LOGO第三版', rating: 5, downloads: 18, views: 92, uploader: '孙七', createTime: '2026-03-01 14:00', project: '品牌升级项目', product: '产品C', brand: '品牌Z', customer: '客户C', dimensions: '5000 × 5000', duration: null, originalName: '品牌LOGO设计.ai', quoteCount: 4, folders: [{id: 'fs3', name: '设计源文件'}], annotations: [] },
  ]
}

// ============ 工具函数 ============
const getFileIcon = (type) => {
  switch (type) {
    case '视频': return Video
    case '图片': return Image
    case '文案': return FileText
    default: return File
  }
}

// ============ 搜索框组件 ============
function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg bg-white text-sm
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      {value && (
        <button onClick={() => onChange('')} className="absolute right-3 top-1/2 -translate-y-1/2">
          <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
        </button>
      )}
    </div>
  )
}

// ============ 项目列表项 ============
function ProjectItem({ project, isSelected, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded-lg transition-colors
        ${isSelected ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100 text-gray-700'}`}
    >
      <Briefcase className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-gray-400'}`} />
      <span className="text-sm truncate flex-1">{project.name}</span>
      {project.recycleCount > 0 && (
        <span className={`text-xs px-1.5 py-0.5 rounded-full flex-shrink-0
          ${isSelected ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
          {project.recycleCount}
        </span>
      )}
    </div>
  )
}

// ============ 确认弹窗 ============
function ConfirmDialog({ title, message, confirmText, confirmType, onConfirm, onCancel, loading }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
        <div className="p-6">
          <div className="flex items-start gap-4">
            {confirmType === 'danger' && (
              <div className="p-2 bg-red-100 rounded-full">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            )}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{message}</p>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 rounded-b-xl flex items-center justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`px-4 py-2 text-sm font-medium text-white rounded-lg disabled:opacity-50 flex items-center gap-2
              ${confirmType === 'danger'
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 素材详情抽屉（只读）============
function MaterialDetailDrawer({ visible, onClose, file }) {
  const [expandedSections, setExpandedSections] = useState({
    fileInfo: true,
    fileAttr: true,
    relation: true,
    media: false,
    data: false
  })

  const getDrawerFileIcon = (type) => {
    switch (type) {
      case '视频': return Video
      case '图片': return Image
      case '文案': return FileText
      default: return File
    }
  }
  const DrawerFileIcon = getDrawerFileIcon(file?.type)

  if (!visible || !file) return null

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            className={`w-4 h-4 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    )
  }

  const InfoRow = ({ label, value }) => (
    <div className="flex items-start py-2">
      <span className="w-24 text-sm text-gray-500 flex-shrink-0">{label}</span>
      <span className="flex-1 text-sm text-gray-900">{value || '-'}</span>
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 - 固定 */}
        <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
          <h3 className="text-base font-semibold text-gray-900">素材详情</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 整个内容区可滚动 */}
        <div className="flex-1 overflow-auto">
          {/* 素材预览 */}
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative mx-4 mt-4 rounded-lg">
            {file.type === '视频' ? (
              <>
                <Video className="w-16 h-16 text-gray-400" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-white transition-colors">
                    <Play className="w-6 h-6 text-gray-700 ml-1" />
                  </div>
                </div>
              </>
            ) : file.type === '图片' ? (
              <>
                <Image className="w-16 h-16 text-gray-400" />
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-0.5 text-xs font-medium bg-white/90 text-gray-600 rounded">
                    {file.type}
                  </span>
                </div>
                <button className="absolute bottom-2 right-2 p-1.5 bg-white/90 rounded hover:bg-white transition-colors" title="查看原图">
                  <ExternalLink className="w-4 h-4 text-gray-500" />
                </button>
              </>
            ) : file.type === '文案' ? (
              <div className="text-center p-4">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 line-clamp-3">{file.notes || '无备注'}</p>
              </div>
            ) : (
              <DrawerFileIcon className="w-16 h-16 text-gray-400" />
            )}
          </div>

          {/* 基础信息区 */}
          <div className="p-4 space-y-4">
            {/* 文件名称 */}
            <div>
              <h2 className="flex-1 text-base font-medium text-gray-900">{file.name}</h2>
            </div>

            {/* 备注 */}
            <div>
              <p className="text-sm text-gray-500">{file.notes || '暂无备注'}</p>
            </div>

            {/* 标签 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">标签</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {file.tags?.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {(!file.tags || file.tags.length === 0) && (
                  <span className="text-sm text-gray-400">暂无标签</span>
                )}
              </div>
            </div>

            {/* 快捷信息 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">尺寸</p>
                <p className="text-sm font-medium text-gray-900">{file.dimensions || '-'}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">时长</p>
                <p className="text-sm font-medium text-gray-900">{file.duration || '-'}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">浏览</p>
                <p className="text-sm font-medium text-gray-900">{file.views}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">下载</p>
                <p className="text-sm font-medium text-gray-900">{file.downloads}</p>
              </div>
            </div>
          </div>

          {/* 可折叠信息区 */}
          <div className="px-4 pb-4">
            {/* 文件信息 */}
            <div className="border-t border-gray-200">
              <button
                onClick={() => toggleSection('fileInfo')}
                className="w-full flex items-center justify-between py-3 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">文件信息</span>
                {expandedSections.fileInfo ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.fileInfo && (
                <div className="pb-3">
                  <InfoRow label="文件类型" value={file.type} />
                  <InfoRow label="文件ID" value={file.fileId} />
                  <InfoRow label="评分" value={renderStars(file.rating || 0)} />
                  <InfoRow label="上传人" value={file.uploader} />
                  <InfoRow label="上传时间" value={file.createTime} />
                </div>
              )}
            </div>

            {/* 文件属性 */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('fileAttr')}
                className="w-full flex items-center justify-between py-3 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">文件属性</span>
                {expandedSections.fileAttr ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.fileAttr && (
                <div className="pb-3">
                  <InfoRow label="原名称" value={file.originalName || file.name} />
                  <InfoRow label="尺寸" value={file.dimensions || '-'} />
                  <InfoRow label="时长" value={file.duration || '-'} />
                  <InfoRow label="大小" value={file.size} />
                  <InfoRow label="格式" value={file.format} />
                  <InfoRow label="添加人" value={file.uploader} />
                  <InfoRow label="添加时间" value={file.createTime} />
                </div>
              )}
            </div>

            {/* 关联属性 */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('relation')}
                className="w-full flex items-center justify-between py-3 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">关联属性</span>
                {expandedSections.relation ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.relation && (
                <div className="pb-3">
                  <InfoRow label="项目" value={file.project} />
                  <InfoRow label="产品" value={file.product} />
                  <InfoRow label="品牌" value={file.brand} />
                  <InfoRow label="客户" value={file.customer} />
                  <InfoRow label="被引用次数" value={file.quoteCount || 0} />
                </div>
              )}
            </div>

            {/* 媒体属性 */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('media')}
                className="w-full flex items-center justify-between py-3 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">媒体属性</span>
                {expandedSections.media ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.media && (
                <div className="pb-3">
                  <InfoRow label="宽度" value={file.width ? `${file.width}px` : '-'} />
                  <InfoRow label="高度" value={file.height ? `${file.height}px` : '-'} />
                  <InfoRow label="时长" value={file.duration || '-'} />
                </div>
              )}
            </div>

            {/* 数据属性 */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('data')}
                className="w-full flex items-center justify-between py-3 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">数据属性</span>
                {expandedSections.data ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.data && (
                <div className="pb-3">
                  <InfoRow label="浏览量" value={file.views} />
                  <InfoRow label="下载量" value={file.downloads} />
                  <InfoRow label="引用数" value={file.quoteCount || 0} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============ 主页面 ============
export default function RecycleBin() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedMaterials, setSelectedMaterials] = useState([])
  const [detailMaterial, setDetailMaterial] = useState(null)
  const [confirmDialog, setConfirmDialog] = useState(null)
  const [operationLoading, setOperationLoading] = useState(false)
  const [toast, setToast] = useState(null)

  // 搜索相关
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFields, setSearchFields] = useState({
    fileName: true,
    fileId: false,
    notes: true,
    tags: true,
  })
  const [showSearchFields, setShowSearchFields] = useState(false)

  // 筛选相关
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const [filters, setFilters] = useState({
    fileType: [],
    tags: [],
  })

  // 排序相关
  const [sortBy, setSortBy] = useState('deletedTime')
  const [sortOrder, setSortOrder] = useState('desc')
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  const sortOptions = [
    { value: 'deletedTime', label: '删除时间' },
    { value: 'fileName', label: '文件名称' },
    { value: 'fileSize', label: '文件大小' },
    { value: 'rating', label: '评分' },
  ]

  // 初始化选中项目
  useEffect(() => {
    if (mockProjects.length > 0) {
      const firstProject = mockProjects.find(p => p.recycleCount > 0) || mockProjects[0]
      setSelectedProject(firstProject)
    }
  }, [])

  // 加载项目素材
  useEffect(() => {
    if (selectedProject) {
      setLoading(true)
      setSelectedMaterials([])
      setSearchQuery('')
      // 模拟加载
      setTimeout(() => {
        setMaterials(mockRecycleMaterials[selectedProject.id] || [])
        setLoading(false)
      }, 300)
    }
  }, [selectedProject])

  // 显示提示
  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // 筛选文件
  const getFilteredMaterials = () => {
    let result = [...materials]

    // 1. 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(m => {
        const matchFileName = searchFields.fileName && m.name.toLowerCase().includes(query)
        const matchFileId = searchFields.fileId && m.fileId?.toLowerCase() === query
        const matchNotes = searchFields.notes && m.notes?.toLowerCase().includes(query)
        const matchTags = searchFields.tags && m.tags?.some(tag => tag.toLowerCase().includes(query))
        return matchFileName || matchFileId || matchNotes || matchTags
      })
    }

    // 2. 筛选过滤
    if (filters.fileType.length > 0) {
      result = result.filter(m => filters.fileType.includes(m.type))
    }
    if (filters.tags.length > 0) {
      result = result.filter(m => filters.tags.some(tag => m.tags?.includes(tag)))
    }

    // 3. 排序
    result.sort((a, b) => {
      let aVal, bVal
      switch (sortBy) {
        case 'deletedTime':
          aVal = new Date(a.deletedTime).getTime()
          bVal = new Date(b.deletedTime).getTime()
          break
        case 'fileName':
          aVal = a.name.toLowerCase()
          bVal = b.name.toLowerCase()
          break
        case 'fileSize':
          aVal = parseFloat(a.size) * (a.size.includes('GB') ? 1024 : 1)
          bVal = parseFloat(b.size) * (b.size.includes('GB') ? 1024 : 1)
          break
        case 'rating':
          aVal = a.rating || 0
          bVal = b.rating || 0
          break
        default:
          return 0
      }
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : aVal < bVal ? -1 : 0
      } else {
        return aVal < bVal ? 1 : aVal > bVal ? -1 : 0
      }
    })

    return result
  }

  const filteredMaterials = getFilteredMaterials()

  // 全选
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedMaterials(filteredMaterials.map(m => m.id))
    } else {
      setSelectedMaterials([])
    }
  }

  // 单选
  const handleSelect = (id) => {
    setSelectedMaterials(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  // 恢复
  const handleRestore = (ids) => {
    setConfirmDialog({
      title: '确认恢复',
      message: `确定要恢复选中的 ${ids.length} 个素材吗？恢复后将移出回收站。`,
      confirmText: '确认恢复',
      confirmType: 'normal',
      onConfirm: async () => {
        setOperationLoading(true)
        // 模拟操作
        await new Promise(resolve => setTimeout(resolve, 800))
        setMaterials(prev => prev.filter(m => !ids.includes(m.id)))
        setSelectedMaterials([])
        setOperationLoading(false)
        setConfirmDialog(null)
        showToast(`${ids.length} 个素材已恢复`)
      }
    })
  }

  // 永久删除
  const handlePermanentDelete = (ids) => {
    setConfirmDialog({
      title: '永久删除',
      message: `确定要永久删除选中的 ${ids.length} 个素材吗？\n\n此操作不可恢复，请谨慎操作。`,
      confirmText: '永久删除',
      confirmType: 'danger',
      onConfirm: async () => {
        setOperationLoading(true)
        // 模拟操作
        await new Promise(resolve => setTimeout(resolve, 800))
        setMaterials(prev => prev.filter(m => !ids.includes(m.id)))
        setSelectedMaterials([])
        setOperationLoading(false)
        setConfirmDialog(null)
        showToast(`${ids.length} 个素材已永久删除`, 'warning')
      }
    })
  }

  // 单条操作
  const handleSingleRestore = (e, id) => {
    e.stopPropagation()
    handleRestore([id])
  }

  const handleSingleDelete = (e, id) => {
    e.stopPropagation()
    handlePermanentDelete([id])
  }

  // 空状态
  const NoProjectState = () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Briefcase className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-gray-500">当前暂无可查看项目</p>
      </div>
    </div>
  )

  const NoMaterialState = () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trash2 className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-gray-500">当前项目回收站暂无素材</p>
      </div>
    </div>
  )

  const LoadingState = () => (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex items-center gap-2 text-gray-500">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span>加载中...</span>
      </div>
    </div>
  )

  return (
    <div className="flex h-[calc(100vh-140px)] bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* ========== 左侧项目列表 ========== */}
      <div className="w-64 border-r border-gray-200 flex flex-col bg-gray-50">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">项目列表</h2>
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="搜索项目..."
          />
        </div>
        <div className="flex-1 overflow-auto p-2">
          {mockProjects
            .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .map(project => (
              <ProjectItem
                key={project.id}
                project={project}
                isSelected={selectedProject?.id === project.id}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          {mockProjects.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
            <div className="text-center py-8 text-gray-400 text-sm">
              未找到项目
            </div>
          )}
        </div>
      </div>

      {/* ========== 右侧内容区 ========== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedProject ? (
          <>
            {/* 顶部信息栏 */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{selectedProject.name}</h2>
                  <p className="text-sm text-gray-500 mt-0.5">
                    回收站素材：{materials.length} 个
                    <span className="mx-2">·</span>
                    仅展示当前用户在该项目下可见的已删除素材
                  </p>
                </div>
                {selectedMaterials.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                      已选择 {selectedMaterials.length} 项
                    </span>
                    <button
                      onClick={() => handleRestore(selectedMaterials)}
                      className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-4 h-4" />
                      批量恢复
                    </button>
                    <button
                      onClick={() => handlePermanentDelete(selectedMaterials)}
                      className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" />
                      批量永久删除
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 搜索和筛选栏 */}
            <div className="px-6 py-4 border-b border-gray-200">
              {/* 搜索和功能按钮 */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* 搜索框 */}
                  <div className="relative">
                    <div className="flex items-center">
                      <div className="w-64">
                        <SearchInput
                          value={searchQuery}
                          onChange={setSearchQuery}
                          placeholder="搜索文件..."
                        />
                      </div>
                      <button
                        onClick={() => setShowSearchFields(!showSearchFields)}
                        className={`ml-2 p-2 text-sm border rounded-lg transition-colors ${showSearchFields ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                        title="选择搜索字段"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    {/* 搜索字段选择面板 */}
                    {showSearchFields && (
                      <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg border border-gray-200 shadow-lg z-20 p-3">
                        <p className="text-xs text-gray-500 mb-2">搜索字段</p>
                        {Object.entries(searchFields).map(([key, checked]) => (
                          <label key={key} className="flex items-center gap-2 py-1 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => setSearchFields(prev => ({ ...prev, [key]: !prev[key] }))}
                              className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600"
                            />
                            <span className="text-sm text-gray-700">
                              {key === 'fileName' && '文件名称'}
                              {key === 'fileId' && '文件ID'}
                              {key === 'notes' && '备注'}
                              {key === 'tags' && '标签'}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 筛选按钮 */}
                  <button
                    onClick={() => setShowFilterPanel(!showFilterPanel)}
                    className={`flex items-center gap-2 px-3 py-2 text-sm border rounded-lg transition-colors ${showFilterPanel || filters.fileType.length > 0 || filters.tags.length > 0 ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Filter className="w-4 h-4" />
                    筛选
                    {(filters.fileType.length > 0 || filters.tags.length > 0) && (
                      <span className="px-1.5 py-0.5 text-xs bg-blue-600 text-white rounded-full">
                        {filters.fileType.length + filters.tags.length}
                      </span>
                    )}
                  </button>

                  {/* 排序下拉 */}
                  <div className="relative">
                    <button
                      onClick={() => setShowSortDropdown(!showSortDropdown)}
                      className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <ArrowUpDown className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">
                        {sortOptions.find(o => o.value === sortBy)?.label}
                        {sortOrder === 'desc' ? ' ↓' : ' ↑'}
                      </span>
                    </button>
                    {showSortDropdown && (
                      <div className="absolute top-full left-0 mt-1 w-40 bg-white rounded-lg border border-gray-200 shadow-lg z-10">
                        {sortOptions.map(option => (
                          <button
                            key={option.value}
                            onClick={() => {
                              if (sortBy === option.value) {
                                setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
                              } else {
                                setSortBy(option.value)
                                setSortOrder('desc')
                              }
                              setShowSortDropdown(false)
                            }}
                            className={`w-full px-3 py-2 text-sm text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${sortBy === option.value ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
                          >
                            {option.label}
                            {sortBy === option.value && (sortOrder === 'desc' ? ' ↓' : ' ↑')}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 右侧统计 */}
                <div className="text-sm text-gray-500">
                  共 {filteredMaterials.length} 个素材
                </div>
              </div>

              {/* 筛选面板 */}
              {showFilterPanel && (
                <div className="p-4 bg-gray-50 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">筛选条件</span>
                    <button
                      onClick={() => {
                        setFilters({ fileType: [], tags: [] })
                      }}
                      className="text-xs text-gray-500 hover:text-gray-700"
                    >
                      重置
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {/* 文件类型 */}
                    <div>
                      <p className="text-xs text-gray-500 mb-2">文件类型</p>
                      <div className="flex flex-wrap gap-2">
                        {['图片', '视频', '文案', '素材'].map(type => (
                          <button
                            key={type}
                            onClick={() => {
                              setFilters(prev => ({
                                ...prev,
                                fileType: prev.fileType.includes(type)
                                  ? prev.fileType.filter(t => t !== type)
                                  : [...prev.fileType, type]
                              }))
                            }}
                            className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                              filters.fileType.includes(type)
                                ? 'bg-blue-50 border-blue-500 text-blue-600'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* 标签 */}
                    <div>
                      <p className="text-xs text-gray-500 mb-2">标签</p>
                      <div className="flex flex-wrap gap-2">
                        {['春节', '促销', '重要', '精选', '产品'].map(tag => (
                          <button
                            key={tag}
                            onClick={() => {
                              setFilters(prev => ({
                                ...prev,
                                tags: prev.tags.includes(tag)
                                  ? prev.tags.filter(t => t !== tag)
                                  : [...prev.tags, tag]
                              }))
                            }}
                            className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                              filters.tags.includes(tag)
                                ? 'bg-blue-50 border-blue-500 text-blue-600'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 批量操作栏 */}
              {selectedMaterials.length > 0 && (
                <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-blue-700">
                    已选择 {selectedMaterials.length} 个素材
                  </span>
                  <button
                    onClick={() => handleRestore(selectedMaterials)}
                    className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
                  >
                    <RotateCcw className="w-4 h-4" />
                    批量恢复
                  </button>
                  <button
                    onClick={() => handlePermanentDelete(selectedMaterials)}
                    className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                    批量永久删除
                  </button>
                  <button
                    onClick={() => setSelectedMaterials([])}
                    className="ml-auto text-sm text-gray-500 hover:text-gray-700"
                  >
                    取消选择
                  </button>
                </div>
              )}
            </div>

            {/* 卡片区 */}
            <div className="flex-1 overflow-auto p-4">
              {loading ? (
                <LoadingState />
              ) : materials.length === 0 ? (
                <NoMaterialState />
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredMaterials.map(material => {
                    const FileIcon = getFileIcon(material.type)
                    const isSelected = selectedMaterials.includes(material.id)
                    return (
                      <div
                        key={material.id}
                        onClick={() => setDetailMaterial(material)}
                        className={`bg-white rounded-xl border transition-all cursor-pointer
                          ${isSelected ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300 hover:shadow-md'}`}
                      >
                        {/* 预览区 */}
                        <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-xl flex items-center justify-center relative">
                          <FileIcon className="w-12 h-12 text-gray-400" />
                          {/* 选中标记 */}
                          <div
                            className="absolute top-2 left-2"
                            onClick={e => e.stopPropagation()}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleSelect(material.id)}
                              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 bg-white/90"
                            />
                          </div>
                          {/* 类型标签 */}
                          <span className="absolute top-2 right-2 px-2 py-0.5 text-xs bg-white/90 text-gray-600 rounded">
                            {material.type}
                          </span>
                        </div>
                        {/* 信息区 */}
                        <div className="p-3">
                          <h3 className="text-sm font-medium text-gray-900 truncate mb-1">{material.name}</h3>
                          <p className="text-xs text-gray-500 truncate">{material.size}</p>
                          {/* 操作按钮 */}
                          <div className="flex items-center gap-2 mt-3" onClick={e => e.stopPropagation()}>
                            <button
                              onClick={(e) => handleSingleRestore(e, material.id)}
                              className="flex-1 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 flex items-center justify-center gap-1"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              恢复
                            </button>
                            <button
                              onClick={(e) => handleSingleDelete(e, material.id)}
                              className="flex-1 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 flex items-center justify-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              删除
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </>
        ) : (
          <NoProjectState />
        )}
      </div>

      {/* ========== 详情抽屉 ========== */}
      <MaterialDetailDrawer
        visible={!!detailMaterial}
        onClose={() => setDetailMaterial(null)}
        file={detailMaterial}
      />

      {/* ========== 确认弹窗 ========== */}
      {confirmDialog && (
        <ConfirmDialog
          title={confirmDialog.title}
          message={confirmDialog.message}
          confirmText={confirmDialog.confirmText}
          confirmType={confirmDialog.confirmType}
          onConfirm={confirmDialog.onConfirm}
          onCancel={() => setConfirmDialog(null)}
          loading={operationLoading}
        />
      )}

      {/* ========== Toast ========== */}
      {toast && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg shadow-lg text-sm font-medium z-50
          ${toast.type === 'warning' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white'}`}>
          {toast.message}
        </div>
      )}
    </div>
  )
}
