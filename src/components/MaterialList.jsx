import React, { useState } from 'react'
import {
  Search,
  Grid,
  List,
  Upload,
  Filter,
  ArrowUpDown,
  ChevronDown,
  Check,
  Image as ImageIcon,
  Clock,
  Flame,
  Sparkles,
  BarChart3,
  ExternalLink,
  Download,
  Send,
  FolderPlus,
  X,
  ChevronRight,
  Tag,
} from 'lucide-react'

const quickTags = [
  { name: '最近使用', icon: Clock },
  { name: '新增素材', icon: Sparkles },
  { name: '高频引用', icon: BarChart3 },
]

const sortOptions = [
  { value: 'newest', label: '最新上传' },
  { value: 'oldest', label: '最早上传' },
  { value: 'mostViewed', label: '最多浏览' },
  { value: 'mostDownloaded', label: '最多下载' },
  { value: 'nameAsc', label: '名称 A-Z' },
  { value: 'nameDesc', label: '名称 Z-A' },
]

// 模拟素材数据
const mockMaterials = [
  { id: 1, name: '人物肖像_001', format: 'JPG', size: '2.4MB', width: 1920, height: 1080, category: '人物', tags: ['人像', '室内'], createdAt: '2026-03-15', views: 1280, downloads: 56, customer: '客户A', brand: '品牌X', product: '产品1', project: '项目甲' },
  { id: 2, name: '户外风景_雪山', format: 'PNG', size: '5.1MB', width: 3840, height: 2160, category: '风景', tags: ['自然', '雪山'], createdAt: '2026-03-18', views: 890, downloads: 34, customer: '客户B', brand: '品牌Y', product: '产品2', project: '项目乙' },
  { id: 3, name: '建筑设计_现代', format: 'JPG', size: '3.2MB', width: 2560, height: 1440, category: '建筑', tags: ['建筑', '现代'], createdAt: '2026-03-20', views: 2100, downloads: 120, customer: '客户A', brand: '品牌X', product: '产品3', project: '项目甲' },
  { id: 4, name: '产品展示_手机', format: 'PNG', size: '1.8MB', width: 1920, height: 1920, category: '产品', tags: ['产品', '数码'], createdAt: '2026-03-22', views: 560, downloads: 23, customer: '客户C', brand: '品牌Z', product: '产品4', project: '项目丙' },
  { id: 5, name: '城市天际线_夜景', format: 'JPG', size: '4.5MB', width: 3840, height: 2160, category: '建筑', tags: ['城市', '夜景'], createdAt: '2026-03-25', views: 1890, downloads: 78, customer: '客户B', brand: '品牌Y', product: '产品5', project: '项目乙' },
  { id: 6, name: '美食摄影_披萨', format: 'JPG', size: '2.1MB', width: 1920, height: 1280, category: '美食', tags: ['美食', '西餐'], createdAt: '2026-03-26', views: 420, downloads: 15, customer: '客户A', brand: '品牌X', product: '产品1', project: '项目丁' },
  { id: 7, name: '自然纹理_木材', format: 'JPG', size: '1.5MB', width: 2048, height: 2048, category: '纹理', tags: ['纹理', '自然'], createdAt: '2026-03-27', views: 320, downloads: 12, customer: '客户C', brand: '品牌Z', product: '产品4', project: '项目丙' },
  { id: 8, name: '科技背景_抽象', format: 'PNG', size: '3.8MB', width: 2560, height: 1440, category: '背景', tags: ['背景', '科技'], createdAt: '2026-03-28', views: 1560, downloads: 89, customer: '客户B', brand: '品牌Y', product: '产品2', project: '项目甲' },
]

// 模拟项目数据
const mockProjects = [
  { id: 'p1', name: '项目甲', customer: '客户A', brand: '品牌X' },
  { id: 'p2', name: '项目乙', customer: '客户B', brand: '品牌Y' },
  { id: 'p3', name: '项目丙', customer: '客户C', brand: '品牌Z' },
  { id: 'p4', name: '项目丁', customer: '客户A', brand: '品牌X' },
]

// 引用弹窗
function QuoteModal({ visible, material, onClose, onConfirm }) {
  const [selectedProject, setSelectedProject] = useState(null)

  if (!visible || !material) return null

  const handleConfirm = () => {
    if (selectedProject) {
      onConfirm(selectedProject)
      setSelectedProject(null)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 */}
        <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">引用素材</h3>
            <p className="text-sm text-gray-500 mt-0.5">选择要引用的项目</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-auto p-6">
          {/* 素材信息 */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{material.name}</p>
                <p className="text-xs text-gray-500">{material.format} · {material.size}</p>
              </div>
            </div>
          </div>

          {/* 项目列表 */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">选择项目</p>
            <div className="space-y-2">
              {mockProjects.map(project => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    selectedProject === project.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedProject === project.id
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedProject === project.id && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">{project.name}</p>
                      <p className="text-xs text-gray-500">{project.customer} · {project.brand}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 底部操作 */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button
              onClick={handleConfirm}
              disabled={!selectedProject}
              className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg ${
                selectedProject
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              确认引用
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// 推送到媒体弹窗
function PushToMediaModal({ visible, material, onClose, onConfirm }) {
  const [step, setStep] = useState(1) // 1: 项目, 2: 媒体, 3: 账户
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedMedia, setSelectedMedia] = useState(null)
  const [selectedAccount, setSelectedAccount] = useState(null)

  const mediaOptions = [
    { id: 'jul', name: '巨量引擎' },
    { id: 'qc', name: '千川' },
  ]

  const accountOptions = {
    jul: [
      { id: 'acc1', name: '账户A-巨量' },
      { id: 'acc2', name: '账户B-巨量' },
    ],
    qc: [
      { id: 'acc3', name: '账户A-千川' },
      { id: 'acc4', name: '账户B-千川' },
    ],
  }

  if (!visible || !material) return null

  const handleReset = () => {
    setStep(1)
    setSelectedProject(null)
    setSelectedMedia(null)
    setSelectedAccount(null)
  }

  const handleClose = () => {
    handleReset()
    onClose()
  }

  const handleConfirm = () => {
    if (selectedProject && selectedMedia && selectedAccount) {
      onConfirm({ project: selectedProject, media: selectedMedia, account: selectedAccount })
      handleReset()
    }
  }

  const currentAccounts = selectedMedia ? accountOptions[selectedMedia] || [] : []

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={handleClose} />
      <div className="relative w-full max-w-md bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 */}
        <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">推送到媒体</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {step === 1 && '选择项目'}
              {step === 2 && '选择媒体平台'}
              {step === 3 && '选择账户'}
            </p>
          </div>
          <button onClick={handleClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-auto p-6">
          {/* 素材信息 */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{material.name}</p>
                <p className="text-xs text-gray-500">{material.format} · {material.size}</p>
              </div>
            </div>
          </div>

          {/* 步骤指示器 */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
            <div className={`flex-1 h-0.5 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
            <div className={`flex-1 h-0.5 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
          </div>

          {/* 步骤1: 选择项目 */}
          {step === 1 && (
            <div className="space-y-2">
              {mockProjects.map(project => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    selectedProject === project.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedProject === project.id
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedProject === project.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">{project.name}</p>
                      <p className="text-xs text-gray-500">{project.customer} · {project.brand}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          )}

          {/* 步骤2: 选择媒体 */}
          {step === 2 && (
            <div className="space-y-2">
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                返回选择项目
              </button>
              {mediaOptions.map(media => (
                <button
                  key={media.id}
                  onClick={() => setSelectedMedia(media.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    selectedMedia === media.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedMedia === media.id
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedMedia === media.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">{media.name}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          )}

          {/* 步骤3: 选择账户 */}
          {step === 3 && (
            <div className="space-y-2">
              <button
                onClick={() => setStep(2)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                返回选择媒体
              </button>
              {currentAccounts.map(account => (
                <button
                  key={account.id}
                  onClick={() => setSelectedAccount(account.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    selectedAccount === account.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedAccount === account.id
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAccount === account.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">{account.name}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 底部操作 */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button
              onClick={step === 3 ? handleConfirm : () => {
                if (step === 1 && selectedProject) setStep(2)
                if (step === 2 && selectedMedia) setStep(3)
              }}
              disabled={step === 1 ? !selectedProject : step === 2 ? !selectedMedia : !selectedAccount}
              className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg ${
                (step === 1 && selectedProject) || (step === 2 && selectedMedia) || (step === 3 && selectedAccount)
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {step === 3 ? '确认推送' : '下一步'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// 添加到文件夹弹窗
function AddToFolderModal({ visible, material, onClose, onConfirm }) {
  const [step, setStep] = useState(1) // 1: 子项目, 2: 文件夹
  const [selectedSubProject, setSelectedSubProject] = useState(null)
  const [selectedFolder, setSelectedFolder] = useState(null)

  // 模拟子项目数据
  const subProjects = [
    { id: 'sp1', name: '子项目A', parent: '项目甲' },
    { id: 'sp2', name: '子项目B', parent: '项目甲' },
    { id: 'sp3', name: '子项目C', parent: '项目乙' },
  ]

  // 模拟文件夹数据
  const foldersData = {
    sp1: [
      { id: 'f1', name: '文件夹1' },
      { id: 'f2', name: '文件夹2' },
    ],
    sp2: [
      { id: 'f3', name: '文件夹3' },
    ],
    sp3: [
      { id: 'f4', name: '文件夹4' },
      { id: 'f5', name: '文件夹5' },
    ],
  }

  if (!visible || !material) return null

  const handleReset = () => {
    setStep(1)
    setSelectedSubProject(null)
    setSelectedFolder(null)
  }

  const handleClose = () => {
    handleReset()
    onClose()
  }

  const handleConfirm = () => {
    if (selectedSubProject && selectedFolder) {
      onConfirm({ subProject: selectedSubProject, folder: selectedFolder })
      handleReset()
    }
  }

  const currentFolders = selectedSubProject ? foldersData[selectedSubProject] || [] : []

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={handleClose} />
      <div className="relative w-full max-w-md bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 */}
        <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">添加到文件夹</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {step === 1 ? '选择子项目' : '选择文件夹'}
            </p>
          </div>
          <button onClick={handleClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-auto p-6">
          {/* 素材信息 */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{material.name}</p>
                <p className="text-xs text-gray-500">{material.format} · {material.size}</p>
              </div>
            </div>
          </div>

          {/* 步骤指示器 */}
          <div className="flex items-center gap-2 mb-6">
            <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
            <div className={`flex-1 h-0.5 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
          </div>

          {/* 步骤1: 选择子项目 */}
          {step === 1 && (
            <div className="space-y-2">
              {subProjects.map(sub => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubProject(sub.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    selectedSubProject === sub.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedSubProject === sub.id
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedSubProject === sub.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-medium text-gray-900">{sub.name}</p>
                      <p className="text-xs text-gray-500">归属：{sub.parent}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          )}

          {/* 步骤2: 选择文件夹 */}
          {step === 2 && (
            <div className="space-y-2">
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
                返回选择子项目
              </button>
              {currentFolders.length > 0 ? (
                currentFolders.map(folder => (
                  <button
                    key={folder.id}
                    onClick={() => setSelectedFolder(folder.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-lg border transition-colors ${
                      selectedFolder === folder.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedFolder === folder.id
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {selectedFolder === folder.id && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-gray-900">{folder.name}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">该子项目下暂无文件夹</div>
              )}
            </div>
          )}
        </div>

        {/* 底部操作 */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <button
              onClick={handleClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button
              onClick={step === 2 ? handleConfirm : () => setStep(2)}
              disabled={step === 1 ? !selectedSubProject : !selectedFolder}
              className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg ${
                (step === 1 ? selectedSubProject : selectedFolder)
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {step === 2 ? '确认添加' : '下一步'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MaterialList({ showFilter, onToggleFilter, onSelectMaterial, savedPresets = [], onApplyPreset, onDeletePreset }) {
  const [viewMode, setViewMode] = useState('card')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [showSortDropdown, setShowSortDropdown] = useState(false)
  const [selectedTags, setSelectedTags] = useState([])
  const [contextMenu, setContextMenu] = useState(null) // { x, y, material }
  const [quoteModal, setQuoteModal] = useState(null) // { material }
  const [pushToMediaModal, setPushToMediaModal] = useState(null) // { material }
  const [addToFolderModal, setAddToFolderModal] = useState(null) // { material }

  const toggleQuickTag = (tagName) => {
    setSelectedTags(prev =>
      prev.includes(tagName)
        ? prev.filter(t => t !== tagName)
        : [...prev, tagName]
    )
  }

  const handleApplySavedPreset = (preset) => {
    if (onApplyPreset) {
      onApplyPreset(preset)
    }
  }

  const handleContextMenu = (e, material) => {
    e.preventDefault()
    setContextMenu({ x: e.clientX, y: e.clientY, material })
  }

  const handleCloseContextMenu = () => {
    setContextMenu(null)
  }

  const handleQuote = (material) => {
    handleCloseContextMenu()
    setQuoteModal({ material })
  }

  const handlePushToMedia = (material) => {
    handleCloseContextMenu()
    setPushToMediaModal({ material })
  }

  const handleAddToFolder = (material) => {
    handleCloseContextMenu()
    setAddToFolderModal({ material })
  }

  const menuItems = [
    { label: '引用', icon: ExternalLink, action: handleQuote },
    { label: '下载', icon: Download, action: (m) => console.log('下载', m) },
    { label: '推送到媒体', icon: Send, action: handlePushToMedia },
    { label: '添加到文件夹', icon: FolderPlus, action: handleAddToFolder },
  ]

  return (
    <>
      {/* 功能栏 */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
        <div className="flex items-center gap-3">
          {!showFilter && (
            <button
              onClick={onToggleFilter}
              className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-lg border border-gray-200"
            >
              <Filter className="w-4 h-4" />
            </button>
          )}

          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索素材名称"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={onToggleFilter}
            className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
              showFilter
                ? 'bg-blue-50 border-blue-500 text-blue-600'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4 inline mr-1" />
            筛选
          </button>

          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="px-4 py-2.5 text-sm font-medium bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 flex items-center gap-2"
            >
              <ArrowUpDown className="w-4 h-4" />
              {sortOptions.find(o => o.value === sortBy)?.label}
              <ChevronDown className="w-4 h-4" />
            </button>
            {showSortDropdown && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg border border-gray-200 shadow-lg py-1 z-10">
                {sortOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value)
                      setShowSortDropdown(false)
                    }}
                    className="w-full px-4 py-2 text-sm text-left text-gray-600 hover:bg-gray-50 flex items-center justify-between"
                  >
                    {option.label}
                    {sortBy === option.value && <Check className="w-4 h-4 text-blue-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="px-4 py-2.5 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Upload className="w-4 h-4" />
            上传
          </button>

          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('card')}
              className={`p-2.5 ${viewMode === 'card' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 快捷搜索标签 */}
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100 flex-wrap">
          <span className="text-sm text-gray-500">快捷搜索：</span>
          {quickTags.map(tag => {
            const Icon = tag.icon
            return (
              <button
                key={tag.name}
                onClick={() => toggleQuickTag(tag.name)}
                className={`px-3 py-1.5 text-sm rounded-lg flex items-center gap-1.5 transition-colors ${
                  selectedTags.includes(tag.name)
                    ? 'bg-blue-50 text-blue-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tag.name}
              </button>
            )
          })}
          {savedPresets.map((preset, idx) => (
            <div key={`preset-${idx}`} className="group relative flex items-center">
              <button
                onClick={() => handleApplySavedPreset(preset)}
                className="px-3 py-1.5 text-sm rounded-lg flex items-center gap-1.5 transition-colors bg-blue-50 text-blue-600 hover:bg-blue-100"
              >
                <Tag className="w-3.5 h-3.5" />
                {preset.name}
              </button>
              <button
                onClick={() => onDeletePreset && onDeletePreset(idx)}
                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 素材列表 */}
      {viewMode === 'card' ? (
        <div className="grid grid-cols-4 gap-4">
          {mockMaterials.map(material => (
            <div
              key={material.id}
              onClick={() => onSelectMaterial(material)}
              onContextMenu={(e) => handleContextMenu(e, material)}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
            >
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                <ImageIcon className="w-12 h-12 text-gray-400" />
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-0.5 text-xs font-medium bg-white/90 text-gray-600 rounded">
                    {material.format}
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-gray-900 truncate">{material.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400">{material.size}</span>
                  <span className="text-xs text-gray-400">{material.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">名称</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">格式</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">分类</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">大小</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">尺寸</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">浏览</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">下载</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockMaterials.map(material => (
                <tr
                  key={material.id}
                  onClick={() => onSelectMaterial(material)}
                  onContextMenu={(e) => handleContextMenu(e, material)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                        <ImageIcon className="w-5 h-5 text-gray-400" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{material.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{material.format}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{material.category}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{material.size}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{material.width}×{material.height}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{material.views}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{material.downloads}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 右键菜单 */}
      {contextMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={handleCloseContextMenu} />
          <div
            className="fixed z-50 bg-white rounded-lg border border-gray-200 shadow-lg py-1 min-w-[160px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            {menuItems.map((item, index) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    item.action(contextMenu.material)
                    handleCloseContextMenu()
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Icon className="w-4 h-4 text-gray-400" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </>
      )}

      {/* 引用弹窗 */}
      <QuoteModal
        visible={!!quoteModal}
        material={quoteModal?.material}
        onClose={() => setQuoteModal(null)}
        onConfirm={(projectId) => {
          console.log('引用到项目', projectId, quoteModal?.material)
          setQuoteModal(null)
        }}
      />

      {/* 推送到媒体弹窗 */}
      <PushToMediaModal
        visible={!!pushToMediaModal}
        material={pushToMediaModal?.material}
        onClose={() => setPushToMediaModal(null)}
        onConfirm={(data) => {
          console.log('推送到媒体', data, pushToMediaModal?.material)
          setPushToMediaModal(null)
        }}
      />

      {/* 添加到文件夹弹窗 */}
      <AddToFolderModal
        visible={!!addToFolderModal}
        material={addToFolderModal?.material}
        onClose={() => setAddToFolderModal(null)}
        onConfirm={(data) => {
          console.log('添加到文件夹', data, addToFolderModal?.material)
          setAddToFolderModal(null)
        }}
      />

      {/* 素材统计 */}
      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>共 {mockMaterials.length} 个素材</span>
      </div>
    </>
  )
}
