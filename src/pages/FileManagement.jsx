import React, { useState, useEffect } from 'react'
import {
  Search, Plus, Edit2, Trash2, X, Check, ChevronRight, ChevronDown,
  Folder, File, FileText, Image, Video, Upload, Share2,
  Move, MoreHorizontal, RefreshCw, Clock, User, Briefcase, Star,
  ArrowUpDown, Filter, SlidersHorizontal, XCircle, ChevronUp, ChevronLeft,
  Play, ExternalLink, MessageSquare, Tag, FolderOpen, Edit3, Save,
  ChevronRight as ChevronRightIcon, Plus as PlusIcon, Minus, Eye,
  Grid, List, Download, Send, FolderPlus
} from 'lucide-react'

// ============ 模拟数据 ============
const mockData = {
  projects: [
    { id: 'proj1', name: '春节营销项目' },
    { id: 'proj2', name: '新品发布项目' },
    { id: 'proj3', name: '夏季活动项目' },
  ],
  folders: {
    'proj1': {
      personal: [
        { id: 'f1', name: '文案资料', description: '春节相关文案', projectId: 'proj1', type: 'personal', files: [
          { id: 'file1', name: '春节海报文案_v1.docx', fileId: 'F001', type: '文案', uploader: '张三', uploadTime: '2026-03-25 10:30', size: '2.3MB', createTime: '2026-03-20 09:00', tags: ['重要', '急'], markers: ['精选'], notes: '最终版本', duration: null, rating: 5, folders: [{id: 'f1', name: '文案资料'}], annotations: [], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, originalName: '春节海报文案.docx', format: 'DOCX', quoteCount: 3 },
          { id: 'file2', name: '促销语大全.xlsx', fileId: 'F002', type: '文案', uploader: '李四', uploadTime: '2026-03-26 14:20', size: '1.1MB', createTime: '2026-03-18 11:00', tags: ['促销'], markers: [], notes: '包含各类促销语', duration: null, rating: 4, folders: [{id: 'f1', name: '文案资料'}], annotations: [], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, originalName: '促销语.xlsx', format: 'XLSX', quoteCount: 1 },
        ]},
        { id: 'f2', name: '设计素材', description: '视觉素材', projectId: 'proj1', type: 'personal', files: [
          { id: 'file3', name: '红色背景图.psd', fileId: 'F003', type: '图片', uploader: '王五', uploadTime: '2026-03-24 09:00', size: '45.2MB', createTime: '2026-03-15 14:00', tags: ['春节', '红色'], markers: ['精选'], notes: '主视觉背景', duration: null, rating: 5, folders: [{id: 'f2', name: '设计素材'}], annotations: [], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: '3840 × 2160', originalName: '红色背景.psd', format: 'PSD', quoteCount: 5 },
          { id: 'file4', name: '春节图标包.zip', fileId: 'F004', type: '素材', uploader: '张三', uploadTime: '2026-03-25 11:00', size: '12.8MB', createTime: '2026-03-22 16:00', tags: ['图标', '春节'], markers: [], notes: '', duration: null, rating: 3, folders: [{id: 'f2', name: '设计素材'}], annotations: [], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, originalName: '春节图标.zip', format: 'ZIP', quoteCount: 0 },
        ]},
        { id: 'f3', name: '子文件夹', description: '', projectId: 'proj1', type: 'personal', parentId: 'f1', files: [
          { id: 'file5', name: '备选文案.docx', fileId: 'F005', type: '文案', uploader: '张三', uploadTime: '2026-03-27 16:00', size: '1.5MB', createTime: '2026-03-25 10:00', tags: ['备选'], markers: [], notes: '备选方案', duration: null, rating: 2, folders: [{id: 'f3', name: '子文件夹'}], annotations: [], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: null, originalName: '备选文案.docx', format: 'DOCX', quoteCount: 0 },
        ]},
      ],
      shared: [
        { id: 'fs1', name: '共享素材', description: '项目共享资源', projectId: 'proj1', type: 'shared', files: [
          { id: 'sfile1', name: '品牌LOGO.png', fileId: 'F006', type: '图片', uploader: '管理员', uploadTime: '2026-03-20 08:00', size: '2.1MB', createTime: '2026-03-01 09:00', tags: ['品牌', 'LOGO'], markers: ['官方'], notes: '品牌标志', duration: null, rating: 5, folders: [{id: 'fs1', name: '共享素材'}], annotations: [], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: '1920 × 1080', originalName: 'LOGO.png', format: 'PNG', quoteCount: 8 },
          { id: 'sfile2', name: '产品视频.mp4', fileId: 'F007', type: '视频', uploader: '管理员', uploadTime: '2026-03-21 10:00', size: '128.5MB', createTime: '2026-03-10 15:00', tags: ['产品', '视频'], markers: [], notes: '产品宣传片', duration: '00:02:30', rating: 4, folders: [{id: 'fs1', name: '共享素材'}], annotations: [{id: 1, time: '00:07', content: '这个镜头需要调整角度', user: '张三', createTime: '2026-03-22 10:30'}], project: '春节营销项目', product: '产品A', brand: '品牌X', customer: '客户A', dimensions: '1920 × 1080', originalName: '产品视频.mp4', format: 'MP4', quoteCount: 2 },
        ]},
      ]
    },
    'proj2': {
      personal: [
        { id: 'f4', name: '发布会资料', description: '新品发布相关', projectId: 'proj2', type: 'personal', files: [
          { id: 'file6', name: '发布会流程.docx', fileId: 'F008', type: '文案', uploader: '李四', uploadTime: '2026-03-28 09:00', size: '856KB', createTime: '2026-03-26 08:00', tags: ['发布会', '流程'], markers: ['重要'], notes: '详细流程安排', duration: null, rating: 5, folders: [{id: 'f4', name: '发布会资料'}], annotations: [], project: '新品发布项目', product: '产品B', brand: '品牌Y', customer: '客户B', dimensions: null, originalName: '发布会流程.docx', format: 'DOCX', quoteCount: 1 },
        ]},
      ],
      shared: [
        { id: 'fs2', name: '共享资料', description: '', projectId: 'proj2', type: 'shared', files: [] },
      ]
    },
    'proj3': {
      personal: [
        { id: 'f5', name: '活动方案', description: '', projectId: 'proj3', type: 'personal', files: [] },
      ],
      shared: [
        { id: 'fs3', name: '共享素材', description: '', projectId: 'proj3', type: 'shared', files: [] },
      ]
    }
  }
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

const getFolderFiles = (folders) => {
  return folders.reduce((acc, folder) => {
    return [...acc, ...folder.files]
  }, [])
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
        className="w-full pl-9 pr-9 py-2 border border-gray-200 rounded-lg bg-white
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
      />
      {value && (
        <button onClick={() => onChange('')} className="absolute right-3 top-1/2 -translate-y-1/2">
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </div>
  )
}

// ============ 文件夹树节点 ============
function FolderTreeNode({ node, level, selectedId, expandedNodes, onSelect, onToggle, onAddSubFolder, onRename, onDelete, onContextMenu }) {
  const isFolder = node.type === 'folder' || node.type === 'personal' || node.type === 'shared' || node.type === 'project'
  const isExpanded = expandedNodes.includes(node.id)
  const isSelected = selectedId === node.id
  const hasChildren = node.children && node.children.length > 0
  const isPersonalFolder = node.type === 'personal'
  const isSharedFolder = node.type === 'shared'
  const isProjectFolder = node.type === 'project'
  // 普通文件夹和我的文件下的项目文件夹有右键菜单
  const showContextMenu = isPersonalFolder || (isProjectFolder && !node.id.startsWith('proj_shared_'))

  return (
    <div>
      <div
        onClick={() => {
          if (hasChildren) {
            onToggle(node.id)
          }
          if (isFolder) {
            onSelect(node)
          }
        }}
        onContextMenu={(e) => {
          if (showContextMenu) {
            e.preventDefault()
            onContextMenu(e, node)
          }
        }}
        className={`flex items-center gap-2 px-3 py-2 cursor-pointer rounded-lg mb-0.5 group
          ${isSelected ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100 text-gray-700'}`}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
      >
        {hasChildren ? (
          isExpanded ? (
            <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          )
        ) : (
          <span className="w-4" />
        )}

        {node.type === 'root' ? (
          <Folder className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-gray-500'}`} />
        ) : node.type === 'project' ? (
          <Briefcase className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-indigo-500'}`} />
        ) : isPersonalFolder ? (
          <Folder className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-yellow-500'}`} />
        ) : isSharedFolder ? (
          <Folder className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-green-500'}`} />
        ) : (
          <Folder className="w-4 h-4 flex-shrink-0 text-gray-400" />
        )}

        <span className="text-sm truncate flex-1">{node.name}</span>

        {node.fileCount !== undefined && (
          <span className={`text-xs px-1.5 py-0.5 rounded ${isSelected ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
            {node.fileCount}
          </span>
        )}

        {/* 操作按钮 */}
        {isPersonalFolder && (
          <div className="hidden group-hover:flex items-center gap-0.5">
            <button
              onClick={(e) => { e.stopPropagation(); onAddSubFolder(node) }}
              className="p-1 hover:bg-blue-100 rounded"
              title="新建子文件夹"
            >
              <Plus className="w-3 h-3 text-gray-500" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onRename(node) }}
              className="p-1 hover:bg-blue-100 rounded"
              title="重命名"
            >
              <Edit2 className="w-3 h-3 text-gray-500" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(node) }}
              className="p-1 hover:bg-red-100 rounded"
              title="删除"
            >
              <Trash2 className="w-3 h-3 text-gray-500" />
            </button>
          </div>
        )}
      </div>

      {/* 子节点 */}
      {isExpanded && hasChildren && (
        <div>
          {node.children.map(child => (
            <FolderTreeNode
              key={child.id}
              node={child}
              level={level + 1}
              selectedId={selectedId}
              expandedNodes={expandedNodes}
              onSelect={onSelect}
              onToggle={onToggle}
              onAddSubFolder={onAddSubFolder}
              onRename={onRename}
              onDelete={onDelete}
              onContextMenu={onContextMenu}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// ============ 新建/编辑文件夹弹窗 ============
function FolderModal({ visible, onClose, onSave, editingFolder, parentFolder }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (editingFolder) {
      setName(editingFolder.name)
      setDescription(editingFolder.description || '')
    } else {
      setName('')
      setDescription('')
    }
  }, [editingFolder, visible])

  const handleSubmit = () => {
    if (!name.trim()) return
    onSave({ name: name.trim(), description: description.trim() })
    onClose()
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[440px] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">
            {editingFolder ? '编辑文件夹' : '新建文件夹'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {parentFolder && !editingFolder && (
            <p className="text-sm text-gray-500">
              上级文件夹：<span className="text-gray-900">{parentFolder.name}</span>
            </p>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">文件夹名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入文件夹名称"
              maxLength={50}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              文件夹描述 <span className="text-gray-400 font-normal">（选填）</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="请输入文件夹描述"
              maxLength={300}
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg resize-none
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg
                       disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            确定
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 移动文件弹窗 ============
function MoveFileModal({ visible, onClose, onSave, folders, currentFolderId }) {
  const [selectedFolderId, setSelectedFolderId] = useState(null)
  const [expandedNodes, setExpandedNodes] = useState([])

  const toggleNode = (id) => {
    setExpandedNodes(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const handleSubmit = () => {
    if (!selectedFolderId) return
    onSave(selectedFolderId)
    onClose()
  }

  // 构建树形结构
  const buildTree = () => {
    const nodes = []

    // 我的文件
    const myFileChildren = mockData.projects.map(proj => {
      const projFolders = folders.filter(f => f.projectId === proj.id && f.type === 'personal')
      return {
        id: `proj_${proj.id}`,
        name: proj.name,
        type: 'project',
        children: projFolders.map(f => ({
          id: f.id,
          name: f.name,
          type: 'folder',
          fileCount: f.files.length
        }))
      }
    }).filter(p => p.children.length > 0)

    if (myFileChildren.length > 0) {
      nodes.push({
        id: 'my_files',
        name: '我的文件',
        type: 'root',
        children: myFileChildren
      })
    }

    return nodes
  }

  const tree = buildTree()

  if (!visible) return null

  const renderNode = (node, level = 0) => {
    const isExpanded = expandedNodes.includes(node.id)
    const isSelected = selectedFolderId === node.id
    const hasChildren = node.children && node.children.length > 0

    return (
      <div key={node.id}>
        <div
          onClick={() => {
            if (node.type === 'folder') {
              setSelectedFolderId(node.id)
            }
            if (hasChildren) {
              toggleNode(node.id)
            }
          }}
          className={`flex items-center gap-2 px-3 py-2 cursor-pointer rounded-lg mb-0.5
            ${isSelected ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-700'}`}
          style={{ paddingLeft: `${level * 16 + 12}px` }}
        >
          {hasChildren ? (
            isExpanded ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />
          ) : <span className="w-4" />}

          {node.type === 'project' ? (
            <Briefcase className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-indigo-500'}`} />
          ) : (
            <Folder className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-yellow-500'}`} />
          )}
          <span className="text-sm flex-1">{node.name}</span>
          {node.fileCount !== undefined && (
            <span className="text-xs text-gray-400">{node.fileCount}个文件</span>
          )}
          {isSelected && <Check className="w-4 h-4 text-blue-600" />}
        </div>

        {isExpanded && hasChildren && (
          <div>
            {node.children.map(child => renderNode(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[480px] overflow-hidden max-h-[70vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">移动文件到</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-4">
          {tree.map(node => renderNode(node))}
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedFolderId}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            确定移动
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 共享文件确认弹窗 ============
function ShareModal({ visible, onClose, onConfirm, fileName, projectName }) {
  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[400px] overflow-hidden">
        <div className="p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <Share2 className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">确认共享文件</h3>
          <p className="text-sm text-gray-500">
            确定要将「{fileName}」共享到「{projectName}」的共享素材区吗？
            <br />
            原文件将保留在当前位置。
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            确认共享
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 删除确认弹窗 ============
function DeleteModal({ visible, onClose, onConfirm, title, message }) {
  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[380px] overflow-hidden">
        <div className="p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-6 h-6 text-red-600" />
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
          <p className="text-sm text-gray-500">{message}</p>
        </div>
        <div className="flex items-center justify-center gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm text-white bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            删除
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 上传文件弹窗 ============
function UploadModal({ visible, onClose }) {
  const [isDragging, setIsDragging] = useState(false)

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[500px] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">上传文件</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors
              ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false) }}
          >
            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              拖拽文件到此处，或<span className="text-blue-600 cursor-pointer">点击上传</span>
            </p>
            <p className="text-xs text-gray-400">支持 jpg、png、mp4、docx 等格式，单个文件不超过 500MB</p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
          >
            开始上传
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 素材详情抽屉 ============
function MaterialDetailDrawer({ visible, onClose, file, editable }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState('')
  const [editedNotes, setEditedNotes] = useState('')
  const [showTagSelector, setShowTagSelector] = useState(false)
  const [showFolderSelector, setShowFolderSelector] = useState(false)
  const [newAnnotation, setNewAnnotation] = useState('')
  const [annotations, setAnnotations] = useState(file?.annotations || [])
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

  useEffect(() => {
    if (file) {
      setEditedName(file.name)
      setEditedNotes(file.notes || '')
      setAnnotations(file.annotations || [])
    }
  }, [file])

  if (!visible || !file) return null

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const handleSaveName = () => {
    console.log('保存文件名:', editedName)
    setIsEditing(false)
  }

  const handleAddTag = (tag) => {
    console.log('添加标签:', tag)
  }

  const handleRemoveTag = (tag) => {
    console.log('移除标签:', tag)
  }

  const handleAddAnnotation = () => {
    if (!newAnnotation.trim()) return
    const annotation = {
      id: Date.now(),
      time: file.duration ? '00:00' : null,
      content: newAnnotation,
      user: '当前用户',
      createTime: new Date().toLocaleString()
    }
    setAnnotations(prev => [annotation, ...prev])
    setNewAnnotation('')
  }

  const renderStars = (rating, onChange) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            className={`w-4 h-4 cursor-pointer transition-colors ${
              star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 hover:text-yellow-200'
            }`}
            onClick={() => onChange && onChange(star)}
          />
        ))}
      </div>
    )
  }

  const InfoRow = ({ label, value, isLink, onClick }) => (
    <div className="flex items-start py-2">
      <span className="w-24 text-sm text-gray-500 flex-shrink-0">{label}</span>
      <span
        className={`flex-1 text-sm text-gray-900 ${isLink ? 'text-blue-600 cursor-pointer hover:underline' : ''}`}
        onClick={isLink ? onClick : undefined}
      >
        {value || '-'}
      </span>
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
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <button onClick={handleSaveName} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    <Save className="w-4 h-4" />
                  </button>
                  <button onClick={() => setIsEditing(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="flex-1 text-base font-medium text-gray-900">{file.name}</h2>
                  {editable && (
                    <button onClick={() => setIsEditing(true)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* 备注 */}
            <div>
              {editable ? (
                <textarea
                  value={editedNotes}
                  onChange={(e) => setEditedNotes(e.target.value)}
                  placeholder="添加备注..."
                  rows={2}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-sm text-gray-500">{file.notes || '暂无备注'}</p>
              )}
            </div>

            {/* 标签 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">标签</span>
                <button
                  onClick={() => setShowTagSelector(!showTagSelector)}
                  className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  添加
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {file.tags?.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-full"
                  >
                    {tag}
                    {editable && (
                      <button onClick={() => handleRemoveTag(tag)} className="hover:text-blue-800">
                        <Minus className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
                {(!file.tags || file.tags.length === 0) && (
                  <span className="text-sm text-gray-400">暂无标签</span>
                )}
              </div>
              {/* 标签选择器 */}
              {showTagSelector && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <input
                    type="text"
                    placeholder="搜索或输入新标签..."
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg mb-2"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {['重要', '急', '精选', '促销', '春节'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleAddTag(tag)}
                        className="px-2 py-1 text-xs border border-gray-200 rounded-full hover:border-blue-500 hover:text-blue-600"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 文件夹 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">文件夹</span>
                <button
                  onClick={() => setShowFolderSelector(!showFolderSelector)}
                  className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  添加
                </button>
              </div>
              <div className="space-y-1">
                {file.folders?.map(folder => (
                  <div key={folder.id} className="flex items-center justify-between py-1">
                    <span className="text-sm text-gray-700">{folder.name}</span>
                    {editable && (
                      <button className="text-gray-400 hover:text-red-600">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
                {(!file.folders || file.folders.length === 0) && (
                  <button
                    onClick={() => setShowFolderSelector(true)}
                    className="text-sm text-gray-400 hover:text-blue-600"
                  >
                    + 添加到文件夹
                  </button>
                )}
              </div>
            </div>

            {/* 标注 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">标注</span>
                <span className="text-xs text-gray-400">{annotations.length}条</span>
              </div>
              {/* 新增标注 */}
              {editable && file.type === '视频' && (
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    value={newAnnotation}
                    onChange={(e) => setNewAnnotation(e.target.value)}
                    placeholder="输入标注内容..."
                    className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg"
                  />
                  <button
                    onClick={handleAddAnnotation}
                    className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                  >
                    添加
                  </button>
                </div>
              )}
              {/* 标注列表 */}
              <div className="space-y-2 max-h-32 overflow-auto">
                {annotations.length > 0 ? annotations.map(ann => (
                  <div key={ann.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                    {ann.time && (
                      <span className="px-1.5 py-0.5 text-xs bg-blue-100 text-blue-600 rounded">
                        {ann.time}
                      </span>
                    )}
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{ann.content}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{ann.createTime}</p>
                    </div>
                  </div>
                )) : (
                  <p className="text-sm text-gray-400 text-center py-2">暂无标注</p>
                )}
              </div>
            </div>
          </div>

          {/* 信息区 */}
          <div className="px-4 pb-4">
            {/* 文件信息 */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleSection('fileInfo')}
                className="w-full flex items-center justify-between py-3 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">文件信息</span>
                {expandedSections.fileInfo ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.fileInfo && (
                <div className="pb-3">
                  <InfoRow label="文件类型" value={file.type} />
                  <InfoRow label="文件ID" value={file.fileId} />
                  <InfoRow label="评分" value={renderStars(file.rating || 0)} />
                  <InfoRow label="上传人" value={file.uploader} />
                  <InfoRow label="上传时间" value={file.uploadTime} />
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
                {expandedSections.fileAttr ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.fileAttr && (
                <div className="pb-3">
                  <InfoRow label="原名称" value={file.originalName || file.name} />
                  <InfoRow label="尺寸" value={file.dimensions || '-'} />
                  <InfoRow label="时长" value={file.duration || '-'} />
                  <InfoRow label="大小" value={file.size} />
                  <InfoRow label="格式" value={file.format || file.type} />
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
                {expandedSections.relation ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.relation && (
                <div className="pb-3">
                  <InfoRow label="项目" value={file.project} isLink onClick={() => {}} />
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
                {expandedSections.media ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.media && (
                <div className="pb-3">
                  <p className="text-sm text-gray-400 py-2 text-center">无媒体数据</p>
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
                {expandedSections.data ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.data && (
                <div className="pb-3">
                  <p className="text-sm text-gray-400 py-2 text-center">暂无数据</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// 回收站文件详情抽屉
function RecycledFileDetailDrawer({ visible, onClose, file, onRestore, onPermanentDelete }) {
  const [expandedSections, setExpandedSections] = useState({
    fileInfo: true,
    fileAttr: true,
    relation: false,
  })

  if (!visible || !file) return null

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const getFileIcon = (type) => {
    switch (type) {
      case '视频': return Video
      case '图片': return Image
      case '文案': return FileText
      default: return File
    }
  }
  const FileIcon = getFileIcon(file.type)

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white shadow-xl flex flex-col h-full overflow-hidden">
        {/* 头部 - 固定 */}
        <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
          <div>
            <h3 className="text-base font-semibold text-gray-900">素材详情</h3>
            <p className="text-xs text-gray-500">回收站文件</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 整个内容区可滚动 */}
        <div className="flex-1 overflow-auto">
          {/* 素材预览 */}
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative mx-4 mt-4 rounded-lg">
            <FileIcon className="w-16 h-16 text-gray-400" />
            <div className="absolute top-2 right-2">
              <span className="px-2 py-0.5 text-xs font-medium bg-white/90 text-gray-600 rounded">
                {file.type}
              </span>
            </div>
          </div>

          {/* 基础信息区 */}
          <div className="p-4 space-y-4">
            {/* 文件名称 */}
            <div>
              <h2 className="flex-1 text-base font-medium text-gray-900">{file.name}</h2>
            </div>

            {/* 标签 */}
            <div className="flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-gray-400" />
              <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">暂无标签</span>
            </div>
          </div>

          {/* 可折叠区域 */}
          <div className="px-4 pb-4 space-y-2">
            {/* 文件信息 */}
            <div className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('fileInfo')}
                className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">文件信息</span>
                {expandedSections.fileInfo ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.fileInfo && (
                <div className="px-3 pb-3 space-y-2">
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">文件ID</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">原始名称</span>
                    <span className="flex-1 text-gray-900">{file.name}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">格式</span>
                    <span className="flex-1 text-gray-900">{file.type}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">大小</span>
                    <span className="flex-1 text-gray-900">{file.size}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">尺寸</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">时长</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                </div>
              )}
            </div>

            {/* 文件属性 */}
            <div className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('fileAttr')}
                className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">文件属性</span>
                {expandedSections.fileAttr ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.fileAttr && (
                <div className="px-3 pb-3 space-y-2">
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">评分</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">上传人</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">上传时间</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">创建时间</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">删除时间</span>
                    <span className="flex-1 text-red-600">{file.deletedAt}</span>
                  </div>
                </div>
              )}
            </div>

            {/* 关联信息 */}
            <div className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection('relation')}
                className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-gray-50"
              >
                <span className="text-sm font-medium text-gray-900">关联信息</span>
                {expandedSections.relation ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRightIcon className="w-4 h-4 text-gray-400" />}
              </button>
              {expandedSections.relation && (
                <div className="px-3 pb-3 space-y-2">
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">项目</span>
                    <span className="flex-1 text-gray-900">{file.project}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">客户</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">品牌</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">产品</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="w-20 text-gray-500">文件夹</span>
                    <span className="flex-1 text-gray-900">-</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 底部操作 */}
        <div className="flex-shrink-0 px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <button
              onClick={onPermanentDelete}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100"
            >
              永久删除
            </button>
            <button
              onClick={onRestore}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
            >
              恢复文件
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { MaterialDetailDrawer }

export default function FileManagement() {
  const [selectedFolder, setSelectedFolder] = useState(null)
  const [expandedNodes, setExpandedNodes] = useState(['my_files', 'my_shares'])
  const [selectedFiles, setSelectedFiles] = useState([])
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showFolderModal, setShowFolderModal] = useState(false)
  const [editingFolder, setEditingFolder] = useState(null)
  const [parentFolder, setParentFolder] = useState(null)
  const [showMoveModal, setShowMoveModal] = useState(false)
  const [folderSearch, setFolderSearch] = useState('')
  const [showShareModal, setShowShareModal] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(null)
  const [viewMode, setViewMode] = useState('card') // 'list' | 'card'
  const [selectedMaterial, setSelectedMaterial] = useState(null) // 素材详情抽屉
  const [folderContextMenu, setFolderContextMenu] = useState(null) // { x, y, folder }

  // 回收站相关
  const [recycleBinProject, setRecycleBinProject] = useState(null)
  const [recycledFiles, setRecycledFiles] = useState([
    { id: 'rf1', name: '春节海报_v2.jpg', project: '春节营销项目', deletedAt: '2026-03-28', size: '3.2MB', type: '图片' },
    { id: 'rf2', name: '促销文案_final.docx', project: '春节营销项目', deletedAt: '2026-03-27', size: '1.5MB', type: '文案' },
    { id: 'rf3', name: '产品视频_30s.mp4', project: '新品发布项目', deletedAt: '2026-03-26', size: '45MB', type: '视频' },
  ])
  const [recycleBinViewMode, setRecycleBinViewMode] = useState('card')
  const [recycleBinSearch, setRecycleBinSearch] = useState('')
  const [recycleBinSort, setRecycleBinSort] = useState('newest')
  const [recycleBinFilter, setRecycleBinFilter] = useState('')
  const [selectedRecycledFile, setSelectedRecycledFile] = useState(null)

  // 搜索相关
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFields, setSearchFields] = useState({
    fileName: true,
    fileId: false,
    notes: true,
    folderName: true,
    folderDesc: true,
    tags: true,
    markers: false
  })
  const [showSearchFields, setShowSearchFields] = useState(false)

  // 筛选相关
  const [showFilterPanel, setShowFilterPanel] = useState(false)
  const [filters, setFilters] = useState({
    fileType: [],
    fileSize: [],
    uploadTime: [],
    tags: []
  })
  const [filterSearchQueries, setFilterSearchQueries] = useState({})

  // 排序相关
  const [sortBy, setSortBy] = useState('createTime')
  const [sortOrder, setSortOrder] = useState('desc') // 'asc' | 'desc'
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  // 自动选中第一个文件夹
  useEffect(() => {
    const firstPersonalFolder = mockData.folders['proj1']?.personal?.[0]
    if (firstPersonalFolder) {
      setSelectedFolder(firstPersonalFolder)
    }
  }, [])

  const fileTypes = ['全部', '视频', '图片', '文案', '素材', '成片']

  // 筛选选项
  const filterOptions = {
    fileType: ['视频', '图片', '文案', '素材', '成片'],
    fileSize: ['< 1MB', '1-10MB', '10-50MB', '50-100MB', '> 100MB'],
    uploadTime: ['今天', '近7天', '近30天', '近90天', '更早'],
    tags: ['重要', '急', '精选', '官方', '促销', '春节', '红色', '品牌', 'LOGO', '产品', '视频', '发布会', '流程', '备选', '图标', '人像', '风景']
  }

  // 排序选项
  const sortOptions = [
    { value: 'createTime', label: '添加时间' },
    { value: 'uploadTime', label: '上传时间' },
    { value: 'fileName', label: '文件名称' },
    { value: 'originalName', label: '源文件名称' },
    { value: 'fileSize', label: '文件大小' },
    { value: 'duration', label: '时长' },
    { value: 'rating', label: '评分' },
  ]

  // 构建文件夹树数据
  const buildFolderTree = () => {
    const nodes = []

    // 我的文件
    const myFileChildren = mockData.projects.map(proj => {
      const projFolders = mockData.folders[proj.id]?.personal || []
      // 计算项目的总文件数
      const totalFileCount = projFolders.reduce((sum, f) => sum + f.files.length, 0)
      // 收集项目的所有文件
      const allProjectFiles = projFolders.flatMap(f => f.files)
      return {
        id: `proj_${proj.id}`,
        name: proj.name,
        type: 'project',
        fileCount: totalFileCount,
        files: allProjectFiles,
        children: projFolders
          .filter(f => !f.parentId)
          .map(f => ({
            id: f.id,
            name: f.name,
            description: f.description,
            type: 'personal',
            projectId: f.projectId,
            fileCount: f.files.length,
            files: f.files,
            children: projFolders
              .filter(sf => sf.parentId === f.id)
              .map(sf => ({
                id: sf.id,
                name: sf.name,
                description: sf.description,
                type: 'personal',
                projectId: sf.projectId,
                fileCount: sf.files.length,
                files: sf.files,
                parentId: sf.parentId
              }))
          }))
      }
    }).filter(p => p.children.length > 0)

    if (myFileChildren.length > 0) {
      nodes.push({
        id: 'my_files',
        name: '我的文件',
        type: 'root',
        children: myFileChildren
      })
    }

    // 我的共享
    const myShareChildren = mockData.projects.map(proj => {
      const sharedFolders = mockData.folders[proj.id]?.shared || []
      const totalFileCount = sharedFolders.reduce((sum, f) => sum + f.files.length, 0)
      const allProjectFiles = sharedFolders.flatMap(f => f.files)
      return {
        id: `proj_shared_${proj.id}`,
        name: proj.name,
        type: 'project',
        fileCount: totalFileCount,
        files: allProjectFiles,
        children: sharedFolders.map(f => ({
          id: f.id,
          name: f.name,
          description: f.description,
          type: 'shared',
          projectId: f.projectId,
          fileCount: f.files.length,
          files: f.files
        }))
      }
    }).filter(p => p.children.length > 0)

    if (myShareChildren.length > 0) {
      nodes.push({
        id: 'my_shares',
        name: '我的共享',
        type: 'root',
        children: myShareChildren
      })
    }

    return nodes
  }

  // 获取当前文件夹的文件列表
  const getCurrentFiles = () => {
    if (!selectedFolder) return []

    if (selectedFolder.type === 'personal') {
      const folder = Object.values(mockData.folders)
        .flatMap(p => [...(p.personal || []), ...(p.shared || [])])
        .find(f => f.id === selectedFolder.id)
      return folder?.files || []
    }

    if (selectedFolder.type === 'shared') {
      const folder = Object.values(mockData.folders)
        .flatMap(p => p.shared || [])
        .find(f => f.id === selectedFolder.id)
      return folder?.files || []
    }

    if (selectedFolder.type === 'project') {
      return selectedFolder.files || []
    }

    return []
  }

  // 获取所有个人文件夹（用于移动文件）
  const getAllPersonalFolders = () => {
    return Object.values(mockData.folders).flatMap(p => p.personal || [])
  }

  // 过滤文件
  const getFilteredFiles = () => {
    let files = getCurrentFiles()

    // 1. 搜索过滤（多字段）
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      files = files.filter(file => {
        const matchFileName = searchFields.fileName && file.name.toLowerCase().includes(query)
        const matchFileId = searchFields.fileId && file.fileId?.toLowerCase() === query
        const matchNotes = searchFields.notes && file.notes?.toLowerCase().includes(query)
        const matchFolderName = searchFields.folderName && selectedFolder?.name?.toLowerCase().includes(query)
        const matchFolderDesc = searchFields.folderDesc && selectedFolder?.description?.toLowerCase().includes(query)
        const matchTags = searchFields.tags && file.tags?.some(tag => tag.toLowerCase().includes(query))
        const matchMarkers = searchFields.markers && file.markers?.some(m => m.toLowerCase().includes(query))
        return matchFileName || matchFileId || matchNotes || matchFolderName || matchFolderDesc || matchTags || matchMarkers
      })
    }

    // 2. 筛选过滤（多维度）
    if (filters.fileType.length > 0) {
      files = files.filter(file => filters.fileType.includes(file.type))
    }
    if (filters.fileSize.length > 0) {
      files = files.filter(file => {
        const sizeMB = parseFloat(file.size) * (file.size.includes('GB') ? 1024 : 1)
        return filters.fileSize.some(range => {
          if (range === '< 1MB') return sizeMB < 1
          if (range === '1-10MB') return sizeMB >= 1 && sizeMB < 10
          if (range === '10-50MB') return sizeMB >= 10 && sizeMB < 50
          if (range === '50-100MB') return sizeMB >= 50 && sizeMB < 100
          if (range === '> 100MB') return sizeMB >= 100
          return false
        })
      })
    }
    if (filters.uploadTime.length > 0) {
      const now = new Date()
      files = files.filter(file => {
        const uploadDate = new Date(file.uploadTime)
        const diffDays = Math.floor((now - uploadDate) / (1000 * 60 * 60 * 24))
        return filters.uploadTime.some(range => {
          if (range === '今天') return diffDays === 0
          if (range === '近7天') return diffDays <= 7
          if (range === '近30天') return diffDays <= 30
          if (range === '近90天') return diffDays <= 90
          if (range === '更早') return diffDays > 90
          return false
        })
      })
    }
    if (filters.tags.length > 0) {
      files = files.filter(file => filters.tags.some(tag => file.tags?.includes(tag)))
    }

    // 3. 排序
    files.sort((a, b) => {
      let aVal, bVal
      switch (sortBy) {
        case 'createTime':
          aVal = new Date(a.createTime).getTime()
          bVal = new Date(b.createTime).getTime()
          break
        case 'uploadTime':
          aVal = new Date(a.uploadTime).getTime()
          bVal = new Date(b.uploadTime).getTime()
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

    return files
  }

  const filteredFiles = getFilteredFiles()

  // 处理文件选择
  const toggleFileSelection = (fileId) => {
    setSelectedFiles(prev =>
      prev.includes(fileId) ? prev.filter(id => id !== fileId) : [...prev, fileId]
    )
  }

  // 处理全选
  const toggleSelectAll = () => {
    if (selectedFiles.length === filteredFiles.length) {
      setSelectedFiles([])
    } else {
      setSelectedFiles(filteredFiles.map(f => f.id))
    }
  }

  // 新建子文件夹
  const handleAddSubFolder = (parent) => {
    setParentFolder(parent)
    setEditingFolder(null)
    setShowFolderModal(true)
  }

  // 重命名文件夹
  const handleRenameFolder = (folder) => {
    setEditingFolder(folder)
    setParentFolder(null)
    setShowFolderModal(true)
  }

  // 删除文件夹
  const handleDeleteFolder = (folder) => {
    const hasFiles = folder.files && folder.files.length > 0
    setShowDeleteModal({
      type: 'folder',
      data: folder,
      title: '确认删除文件夹',
      message: hasFiles
        ? '该文件夹不为空，仅支持删除空文件夹'
        : `确定要删除文件夹「${folder.name}」吗？`
    })
  }

  // 保存文件夹
  const handleSaveFolder = ({ name, description }) => {
    console.log('保存文件夹', { name, description, editingFolder, parentFolder })
    setShowFolderModal(false)
  }

  // 移动文件
  const handleMoveFile = (file) => {
    setShowMoveModal({ file, targetFolderId: null })
  }

  const handleConfirmMove = (targetFolderId) => {
    console.log('移动文件到', targetFolderId)
    setShowMoveModal(false)
    setSelectedFiles([])
  }

  // 共享文件
  const handleShareFile = (file) => {
    setShowShareModal(file)
  }

  const handleConfirmShare = () => {
    console.log('共享文件', showShareModal?.name)
    setShowShareModal(null)
  }

  // 删除文件
  const handleDeleteFile = (file) => {
    setShowDeleteModal({
      type: 'file',
      data: file,
      title: '确认删除文件',
      message: `确定要将「${file.name}」删除到回收站吗？`
    })
  }

  const handleConfirmDelete = () => {
    console.log('删除', showDeleteModal?.data?.name)
    setShowDeleteModal(null)
    setSelectedFiles(prev => prev.filter(id => id !== showDeleteModal?.data?.id))
  }

  // 批量删除
  const handleBatchDelete = () => {
    setShowDeleteModal({
      type: 'batch',
      data: selectedFiles,
      title: '确认批量删除',
      message: `确定要将 ${selectedFiles.length} 个文件删除到回收站吗？`
    })
  }

  const folderTree = buildFolderTree()
  const currentFolder = selectedFolder
  const isEditable = currentFolder?.type === 'personal'

  return (
    <div className="h-full flex gap-6">
      {/* 左侧文件夹树 */}
      <div className="w-60 bg-white rounded-xl border border-gray-200 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-sm font-medium text-gray-700">文件夹</h3>
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="搜索文件夹"
              value={folderSearch}
              onChange={(e) => setFolderSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-auto p-2">
          {folderTree.map(node => (
            <FolderTreeNode
              key={node.id}
              node={node}
              level={0}
              selectedId={selectedFolder?.id}
              expandedNodes={expandedNodes}
              onSelect={setSelectedFolder}
              onToggle={(id) => setExpandedNodes(prev =>
                prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
              )}
              onAddSubFolder={handleAddSubFolder}
              onRename={handleRenameFolder}
              onDelete={handleDeleteFolder}
              onContextMenu={(e, node) => setFolderContextMenu({ x: e.clientX, y: e.clientY, folder: node })}
            />
          ))}
          {/* 回收站 */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div
              onClick={() => {
                setRecycleBinProject(recycleBinProject ? null : 'all')
                if (recycleBinProject) setSelectedFolder(null)
              }}
              className={`flex items-center gap-2 px-3 py-2 cursor-pointer rounded-lg mb-1 ${
                recycleBinProject ? 'bg-red-50 text-red-700' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Trash2 className={`w-4 h-4 flex-shrink-0 ${recycleBinProject ? 'text-red-500' : 'text-gray-400'}`} />
              <span className="text-sm font-medium">回收站</span>
              <ChevronRight className={`w-4 h-4 ml-auto transition-transform ${recycleBinProject ? 'rotate-90' : ''}`} />
            </div>
            {recycleBinProject && (
              <div className="ml-4">
                {['春节营销项目', '新品发布项目', '夏季活动项目'].map(project => (
                  <div
                    key={project}
                    onClick={() => {
                      setRecycleBinProject(project)
                      setSelectedFolder(null)
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 cursor-pointer rounded-lg ${
                      recycleBinProject === project ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <Briefcase className="w-3 h-3" />
                    <span className="text-xs truncate flex-1">{project}</span>
                    <span className="text-xs text-gray-400">
                      {project === '春节营销项目' ? 2 : project === '新品发布项目' ? 1 : 0}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {/* 存储空间 */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">存储空间</span>
            <span className="text-xs text-gray-400">25.8GB / 100GB</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '25.8%' }} />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-400">已用 25.8GB</span>
            <span className="text-xs text-gray-400">可用 74.2GB</span>
          </div>
        </div>
      </div>

      {/* 右侧文件列表 */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 flex flex-col overflow-hidden">
        {recycleBinProject && recycleBinProject !== 'all' ? (
          <>
            {/* 回收站项目顶部信息栏 */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{recycleBinProject} - 回收站</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {recycledFiles.filter(f => f.project === recycleBinProject).length} 个文件
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setRecycledFiles(prev => prev.filter(f => f.project !== recycleBinProject))}
                    className="px-4 py-2 text-sm text-red-600 border border-red-200 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    清空全部
                  </button>
                </div>
              </div>
              {/* 搜索、筛选、排序 */}
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索文件名称"
                    value={recycleBinSearch}
                    onChange={(e) => setRecycleBinSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <select
                  value={recycleBinFilter}
                  onChange={(e) => setRecycleBinFilter(e.target.value)}
                  className="px-3 py-2 text-sm bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">全部类型</option>
                  <option value="图片">图片</option>
                  <option value="视频">视频</option>
                  <option value="文案">文案</option>
                </select>
                <select
                  value={recycleBinSort}
                  onChange={(e) => setRecycleBinSort(e.target.value)}
                  className="px-3 py-2 text-sm bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="newest">最新删除</option>
                  <option value="oldest">最早删除</option>
                  <option value="name">名称</option>
                  <option value="size">大小</option>
                </select>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setRecycleBinViewMode('card')}
                    className={`p-2 ${recycleBinViewMode === 'card' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setRecycleBinViewMode('list')}
                    className={`p-2 ${recycleBinViewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            {/* 回收站文件列表 */}
            <div className="flex-1 overflow-auto p-6">
              {recycleBinViewMode === 'card' ? (
                <div className="grid grid-cols-4 gap-4">
                  {recycledFiles
                    .filter(f => f.project === recycleBinProject)
                    .filter(f => !recycleBinSearch || f.name.toLowerCase().includes(recycleBinSearch.toLowerCase()))
                    .filter(f => !recycleBinFilter || f.type === recycleBinFilter)
                    .sort((a, b) => {
                      if (recycleBinSort === 'newest') return new Date(b.deletedAt) - new Date(a.deletedAt)
                      if (recycleBinSort === 'oldest') return new Date(a.deletedAt) - new Date(b.deletedAt)
                      if (recycleBinSort === 'name') return a.name.localeCompare(b.name)
                      if (recycleBinSort === 'size') return parseFloat(b.size) - parseFloat(a.size)
                      return 0
                    })
                    .map(file => (
                      <div
                        key={file.id}
                        onClick={() => setSelectedRecycledFile(file)}
                        className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md hover:border-blue-300 transition-all cursor-pointer"
                      >
                        <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                          <File className="w-12 h-12 text-gray-400" />
                          <div className="absolute top-2 right-2">
                            <span className="px-2 py-0.5 text-xs font-medium bg-white/90 text-gray-600 rounded">
                              {file.type}
                            </span>
                          </div>
                        </div>
                        <div className="p-3">
                          <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-400">{file.size}</span>
                            <span className="text-xs text-gray-400">{file.deletedAt}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); setRecycledFiles(prev => prev.filter(f => f.id !== file.id)) }}
                              className="flex-1 px-2 py-1 text-xs text-green-600 bg-green-50 hover:bg-green-100 rounded transition-colors"
                            >
                              恢复
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setRecycledFiles(prev => prev.filter(f => f.id !== file.id)) }}
                              className="flex-1 px-2 py-1 text-xs text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
                            >
                              删除
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {recycledFiles
                    .filter(f => f.project === recycleBinProject)
                    .filter(f => !recycleBinSearch || f.name.toLowerCase().includes(recycleBinSearch.toLowerCase()))
                    .filter(f => !recycleBinFilter || f.type === recycleBinFilter)
                    .sort((a, b) => {
                      if (recycleBinSort === 'newest') return new Date(b.deletedAt) - new Date(a.deletedAt)
                      if (recycleBinSort === 'oldest') return new Date(a.deletedAt) - new Date(b.deletedAt)
                      if (recycleBinSort === 'name') return a.name.localeCompare(b.name)
                      if (recycleBinSort === 'size') return parseFloat(b.size) - parseFloat(a.size)
                      return 0
                    })
                    .map(file => (
                      <div
                        key={file.id}
                        onClick={() => setSelectedRecycledFile(file)}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                            <File className="w-5 h-5 text-gray-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{file.name}</p>
                            <p className="text-xs text-gray-500">{file.size} · 删除于 {file.deletedAt}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => { e.stopPropagation(); setRecycledFiles(prev => prev.filter(f => f.id !== file.id)) }}
                            className="px-3 py-1.5 text-sm text-green-600 border border-green-200 hover:bg-green-50 rounded-lg transition-colors"
                          >
                            恢复
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); setRecycledFiles(prev => prev.filter(f => f.id !== file.id)) }}
                            className="px-3 py-1.5 text-sm text-red-600 border border-red-200 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            永久删除
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </>
        ) : currentFolder ? (
          <>
            {/* 顶部信息栏 */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{currentFolder.name}</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {currentFolder.description || '无描述'} · {currentFolder.fileCount || 0} 个文件
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isEditable && (
                    <>
                      <button
                        onClick={() => setShowUploadModal(true)}
                        className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                      >
                        <Upload className="w-4 h-4" />
                        上传文件
                      </button>
                      <button
                        onClick={() => { setParentFolder(currentFolder); setEditingFolder(null); setShowFolderModal(true) }}
                        className="flex items-center gap-1.5 px-4 py-2 text-sm text-gray-600 border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <Folder className="w-4 h-4" />
                        新建文件夹
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* 批量操作栏 */}
              {selectedFiles.length > 0 && (
                <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg mb-4">
                  <span className="text-sm text-blue-700">
                    已选择 {selectedFiles.length} 个文件
                  </span>
                  <button
                    onClick={() => setShowMoveModal({ file: null, targetFolderId: null })}
                    className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
                  >
                    <Move className="w-4 h-4" />
                    批量移动
                  </button>
                  {isEditable && (
                    <>
                      <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                        <Share2 className="w-4 h-4" />
                        批量共享
                      </button>
                      <button
                        onClick={handleBatchDelete}
                        className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                        批量删除
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setSelectedFiles([])}
                    className="ml-auto text-sm text-gray-500 hover:text-gray-700"
                  >
                    取消选择
                  </button>
                </div>
              )}

              {/* 搜索和筛选 */}
              <div className="flex items-center justify-between">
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
                              {key === 'folderName' && '文件夹名称'}
                              {key === 'folderDesc' && '文件夹描述'}
                              {key === 'tags' && '标签'}
                              {key === 'markers' && '标记'}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 筛选按钮 */}
                  <button
                    onClick={() => setShowFilterPanel(!showFilterPanel)}
                    className={`flex items-center gap-2 px-3 py-2 text-sm border rounded-lg transition-colors ${showFilterPanel || Object.values(filters).some(v => v.length > 0) ? 'bg-blue-50 border-blue-500 text-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                  >
                    <Filter className="w-4 h-4" />
                    筛选
                    {Object.values(filters).some(v => v.length > 0) && (
                      <span className="px-1.5 py-0.5 text-xs bg-blue-600 text-white rounded-full">
                        {Object.values(filters).reduce((sum, v) => sum + v.length, 0)}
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
                            className={`w-full px-3 py-2 text-sm text-left hover:bg-gray-50 flex items-center justify-between
                              ${sortBy === option.value ? 'text-blue-600 bg-blue-50' : 'text-gray-700'}`}
                          >
                            <span>{option.label}</span>
                            {sortBy === option.value && (
                              <span className="text-xs">{sortOrder === 'desc' ? '↓' : '↑'}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 清除筛选 */}
                  {(searchQuery || Object.values(filters).some(v => v.length > 0)) && (
                    <button
                      onClick={() => {
                        setSearchQuery('')
                        setFilters({ fileType: [], fileSize: [], uploadTime: [], tags: [] })
                      }}
                      className="flex items-center gap-1 px-2 py-2 text-sm text-gray-500 hover:text-gray-700"
                    >
                      <XCircle className="w-4 h-4" />
                      清除
                    </button>
                  )}
                </div>

                {/* 视图切换 */}
                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    title="列表视图"
                  >
                    <File className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('card')}
                    className={`p-2 rounded-md transition-colors ${viewMode === 'card' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                    title="卡片视图"
                  >
                    <Folder className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 筛选面板 */}
              {showFilterPanel && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex flex-wrap gap-6">
                    {/* 文件类型 */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">文件类型</p>
                      <div className="flex flex-wrap gap-2">
                        {filterOptions.fileType.map(type => (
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
                            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                              filters.fileType.includes(type)
                                ? 'bg-blue-100 border-blue-500 text-blue-700'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 文件大小 */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">文件大小</p>
                      <div className="flex flex-wrap gap-2">
                        {filterOptions.fileSize.map(size => (
                          <button
                            key={size}
                            onClick={() => {
                              setFilters(prev => ({
                                ...prev,
                                fileSize: prev.fileSize.includes(size)
                                  ? prev.fileSize.filter(s => s !== size)
                                  : [...prev.fileSize, size]
                              }))
                            }}
                            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                              filters.fileSize.includes(size)
                                ? 'bg-blue-100 border-blue-500 text-blue-700'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 上传时间 */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">上传时间</p>
                      <div className="flex flex-wrap gap-2">
                        {filterOptions.uploadTime.map(time => (
                          <button
                            key={time}
                            onClick={() => {
                              setFilters(prev => ({
                                ...prev,
                                uploadTime: prev.uploadTime.includes(time)
                                  ? prev.uploadTime.filter(t => t !== time)
                                  : [...prev.uploadTime, time]
                              }))
                            }}
                            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                              filters.uploadTime.includes(time)
                                ? 'bg-blue-100 border-blue-500 text-blue-700'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 标签 */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">标签</p>
                      <div className="flex flex-wrap gap-2">
                        {filterOptions.tags.slice(0, 8).map(tag => (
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
                            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                              filters.tags.includes(tag)
                                ? 'bg-blue-100 border-blue-500 text-blue-700'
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
            </div>

            {/* 文件列表 */}
            <div className="flex-1 overflow-auto p-6">
              {filteredFiles.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <File className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-sm">暂无文件</p>
                  {isEditable && (
                    <button
                      onClick={() => setShowUploadModal(true)}
                      className="mt-4 px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
                    >
                      上传文件
                    </button>
                  )}
                </div>
              ) : viewMode === 'list' ? (
                /* 列表视图 */
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <input
                          type="checkbox"
                          checked={selectedFiles.length === filteredFiles.length && filteredFiles.length > 0}
                          onChange={toggleSelectAll}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">文件名称</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">大小</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">标签</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">评分</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">上传人</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">上传时间</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredFiles.map(file => {
                      const FileIcon = getFileIcon(file.type)
                      const isSelected = selectedFiles.includes(file.id)

                      return (
                        <tr
                          key={file.id}
                          className={`hover:bg-gray-50 transition-colors ${isSelected ? 'bg-blue-50' : ''}`}
                        >
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleFileSelection(file.id)}
                              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <FileIcon className="w-5 h-5 text-gray-400" />
                              <div>
                                <span
                                  className="text-sm font-medium text-gray-900 hover:text-blue-600 cursor-pointer block"
                                  onClick={() => setSelectedMaterial(file)}
                                >
                                  {file.name}
                                </span>
                                <span className="text-xs text-gray-400">{file.fileId}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-600">{file.type}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-sm text-gray-500">{file.size}</span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1">
                              {file.tags?.slice(0, 2).map(tag => (
                                <span key={tag} className="px-1.5 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">
                                  {tag}
                                </span>
                              ))}
                              {file.tags?.length > 2 && (
                                <span className="text-xs text-gray-400">+{file.tags.length - 2}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map(star => (
                                <Star
                                  key={star}
                                  className={`w-3.5 h-3.5 ${star <= (file.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-600">{file.uploader}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-500">{file.uploadTime}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              {isEditable && (
                                <>
                                  <button
                                    onClick={() => handleMoveFile(file)}
                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="移动"
                                  >
                                    <Move className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleShareFile(file)}
                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                    title="共享"
                                  >
                                    <Share2 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteFile(file)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="删除"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              ) : (
                /* 卡片视图 */
                <div className="grid grid-cols-4 gap-4">
                  {filteredFiles.map(file => {
                    const FileIcon = getFileIcon(file.type)
                    const isSelected = selectedFiles.includes(file.id)

                    return (
                      <div
                        key={file.id}
                        onClick={() => setSelectedMaterial(file)}
                        className={`group bg-white rounded-xl border overflow-hidden cursor-pointer transition-all
                          ${isSelected ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200 hover:shadow-md hover:border-blue-300'}`}
                      >
                        {/* 预览区 */}
                        <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                          <FileIcon className="w-12 h-12 text-gray-400" />
                          {/* 格式标签 */}
                          <div className="absolute top-2 right-2">
                            <span className="px-2 py-0.5 text-xs font-medium bg-white/90 text-gray-600 rounded">
                              {file.type}
                            </span>
                          </div>
                          {/* 选择框 */}
                          <div
                            className={`absolute top-2 left-2 transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleFileSelection(file.id)}
                              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                        {/* 底部信息 */}
                        <div className="p-3">
                          <p className="text-sm font-medium text-gray-900 truncate" title={file.name}>{file.name}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs text-gray-400">{file.size}</span>
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map(star => (
                                <Star
                                  key={star}
                                  className={`w-2.5 h-2.5 ${star <= (file.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {file.tags?.slice(0, 2).map(tag => (
                              <span key={tag} className="px-1.5 py-0.5 text-xs bg-blue-50 text-blue-600 rounded">
                                {tag}
                              </span>
                            ))}
                            {file.tags?.length > 2 && (
                              <span className="text-xs text-gray-400">+{file.tags.length - 2}</span>
                            )}
                          </div>
                        </div>
                        {/* 操作按钮 - hover显示 */}
                        {isEditable && (
                          <div className={`absolute bottom-20 right-2 flex items-center gap-0.5 bg-white/90 rounded-lg p-1 shadow-sm transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleMoveFile(file) }}
                              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="移动"
                            >
                              <Move className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleShareFile(file) }}
                              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="共享"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); handleDeleteFile(file) }}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="删除"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <Folder className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-sm">请选择左侧文件夹查看文件</p>
            </div>
          </div>
        )}
      </div>

      {/* 弹窗 */}
      <FolderModal
        visible={showFolderModal}
        onClose={() => setShowFolderModal(false)}
        onSave={handleSaveFolder}
        editingFolder={editingFolder}
        parentFolder={parentFolder}
      />

      <UploadModal
        visible={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />

      <MoveFileModal
        visible={!!showMoveModal}
        onClose={() => setShowMoveModal(false)}
        onSave={handleConfirmMove}
        folders={getAllPersonalFolders()}
        currentFolderId={selectedFolder?.id}
      />

      <ShareModal
        visible={!!showShareModal}
        onClose={() => setShowShareModal(null)}
        onConfirm={handleConfirmShare}
        fileName={showShareModal?.name}
        projectName={selectedFolder?.projectId ? mockData.projects.find(p => p.id === selectedFolder.projectId)?.name : ''}
      />

      <DeleteModal
        visible={!!showDeleteModal}
        onClose={() => setShowDeleteModal(null)}
        onConfirm={handleConfirmDelete}
        title={showDeleteModal?.title}
        message={showDeleteModal?.message}
      />

      {/* 素材详情抽屉 */}
      <MaterialDetailDrawer
        visible={!!selectedMaterial}
        onClose={() => setSelectedMaterial(null)}
        file={selectedMaterial}
        editable={isEditable}
      />

      {/* 回收站文件详情抽屉 */}
      <RecycledFileDetailDrawer
        visible={!!selectedRecycledFile}
        onClose={() => setSelectedRecycledFile(null)}
        file={selectedRecycledFile}
        onRestore={() => {
          setRecycledFiles(prev => prev.filter(f => f.id !== selectedRecycledFile?.id))
          setSelectedRecycledFile(null)
        }}
        onPermanentDelete={() => {
          setRecycledFiles(prev => prev.filter(f => f.id !== selectedRecycledFile?.id))
          setSelectedRecycledFile(null)
        }}
      />

      {/* 文件夹右键菜单 */}
      {folderContextMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setFolderContextMenu(null)} />
          <div
            className="fixed z-50 bg-white rounded-lg border border-gray-200 shadow-lg py-1 min-w-[180px]"
            style={{ left: folderContextMenu.x, top: folderContextMenu.y }}
          >
            {folderContextMenu.folder.type === 'personal' ? (
              // 普通文件夹菜单
              <>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <FolderPlus className="w-4 h-4 text-gray-400" />
                  新增文件夹
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Folder className="w-4 h-4 text-gray-400" />
                  新增子文件夹
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Move className="w-4 h-4 text-gray-400" />
                  移动文件来
                </button>
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                  设置自动添加
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Star className="w-4 h-4 text-gray-400" />
                  设置快捷指令
                </button>
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Share2 className="w-4 h-4 text-gray-400" />
                  分享到共享素材
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <X className="w-4 h-4 text-gray-400" />
                  取消共享
                </button>
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Send className="w-4 h-4 text-gray-400" />
                  推送到媒体账户
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Edit2 className="w-4 h-4 text-gray-400" />
                  重命名
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Download className="w-4 h-4 text-gray-400" />
                  下载
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Image className="w-4 h-4 text-gray-400" />
                  更换图标
                </button>
              </>
            ) : (
              // 项目文件夹菜单
              <>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <FolderPlus className="w-4 h-4 text-gray-400" />
                  新增子文件夹
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                  设置自动添加
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Star className="w-4 h-4 text-gray-400" />
                  设置快捷指令
                </button>
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Share2 className="w-4 h-4 text-gray-400" />
                  分享到共享素材
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <X className="w-4 h-4 text-gray-400" />
                  取消共享
                </button>
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Send className="w-4 h-4 text-gray-400" />
                  推送到媒体账户
                </button>
                <button
                  onClick={() => setFolderContextMenu(null)}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Download className="w-4 h-4 text-gray-400" />
                  下载
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  )
}
