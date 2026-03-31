import React, { useState, useEffect } from 'react'
import {
  Search, Plus, Edit2, Trash2, X, Check,
  Folder, Tag, Info, Lock, Unlock, ArrowLeft,
  CheckSquare, Square
} from 'lucide-react'

// ============ 模拟数据 ============
const mockProjects = [
  {
    id: 'p1', name: '春节营销项目', customer: '客户A', brand: '品牌X', product: '产品A',
    editable: true, tags: [
      { id: 't1', name: '春节', color: '#EF4444', tagGroupIds: ['g1'] },
      { id: 't2', name: '促销', color: '#F59E0B', tagGroupIds: ['g1'] },
      { id: 't3', name: '红包', color: '#10B981', tagGroupIds: ['g1'] },
      { id: 't4', name: '年味', color: '#3B82F6', tagGroupIds: ['g2'] },
      { id: 't5', name: '红色', color: '#EF4444', tagGroupIds: ['g2'] },
      { id: 't6', name: '海报', color: '#8B5CF6', tagGroupIds: [] },
      { id: 't7', name: '短视频', color: '#EC4899', tagGroupIds: [] },
    ],
    tagGroups: [
      { id: 'g1', name: '春节主题', isDefault: false },
      { id: 'g2', name: '色彩分类', isDefault: false },
    ]
  },
  {
    id: 'p2', name: '新品发布项目', customer: '客户B', brand: '品牌Y', product: '产品B',
    editable: true, tags: [
      { id: 't8', name: '科技', color: '#3B82F6', tagGroupIds: [] },
      { id: 't9', name: '简约', color: '#6B7280', tagGroupIds: [] },
      { id: 't10', name: '发布会', color: '#10B981', tagGroupIds: [] },
    ],
    tagGroups: []
  },
  {
    id: 'p3', name: '夏季活动项目', customer: '客户A', brand: '品牌X', product: '产品C',
    editable: false, tags: [
      { id: 't11', name: '夏天', color: '#F59E0B', tagGroupIds: [] },
      { id: 't12', name: '清凉', color: '#06B6D4', tagGroupIds: [] },
    ],
    tagGroups: []
  },
  {
    id: 'p4', name: '双十一大促', customer: '客户C', brand: '品牌Z', product: '产品D',
    editable: true, tags: [],
    tagGroups: []
  },
]

const tagColors = [
  '#EF4444', '#F59E0B', '#10B981', '#3B82F6',
  '#8B5CF6', '#EC4899', '#06B6D4', '#6B7280'
]

// ============ 工具函数 ============
const getUngroupedTags = (project) => {
  return project.tags.filter(tag => tag.tagGroupIds.length === 0)
}

const getTagsByGroup = (project, groupId) => {
  return project.tags.filter(tag => tag.tagGroupIds.includes(groupId))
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
        className="w-full pl-9 pr-9 py-2.5 border border-gray-200 rounded-lg bg-white
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                   text-sm placeholder:text-gray-400"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 hover:bg-gray-100 rounded"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      )}
    </div>
  )
}

// ============ 项目卡片组件 ============
function ProjectCard({ project, isSelected, onClick }) {
  const displayTags = project.tags.slice(0, 3)
  const remainingCount = project.tags.length - 3

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border p-5 cursor-pointer transition-all hover:shadow-md
        ${isSelected ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'}`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-medium text-gray-900 text-sm">{project.name}</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1
          ${project.editable ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
          {project.editable ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
          {project.editable ? '可编辑' : '仅查看'}
        </span>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs text-gray-500">{project.customer} · {project.brand} · {project.product}</p>
        <div className="flex items-center gap-1.5 flex-wrap">
          {displayTags.map(tag => (
            <span
              key={tag.id}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs text-white"
              style={{ backgroundColor: tag.color }}
            >
              {tag.name}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="text-xs text-gray-400">+{remainingCount}</span>
          )}
          {project.tags.length === 0 && (
            <span className="text-xs text-gray-400">暂无标签</span>
          )}
        </div>
      </div>
    </div>
  )
}

// ============ 标签组操作弹窗 ============
function TagGroupModal({ visible, onClose, onSave, editingGroup }) {
  const [name, setName] = useState('')

  useEffect(() => {
    if (editingGroup) {
      setName(editingGroup.name)
    } else {
      setName('')
    }
  }, [editingGroup, visible])

  const handleSubmit = () => {
    if (!name.trim()) return
    onSave(name.trim())
    onClose()
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[400px] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">
            {editingGroup ? '编辑标签组' : '新增标签组'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">标签组名称</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="请输入标签组名称"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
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

// ============ 批量新增标签弹窗 ============
function BatchTagModal({ visible, onClose, onSave }) {
  const [inputValue, setInputValue] = useState('')
  const [color, setColor] = useState(tagColors[0])
  const [tags, setTags] = useState([])

  useEffect(() => {
    if (visible) {
      setInputValue('')
      setColor(tagColors[0])
      setTags([])
    }
  }, [visible])

  const handleInputChange = (value) => {
    setInputValue(value)
    // 解析逗号、空格、换行分隔的标签
    const parsed = value.split(/[,，\n\s]+/).map(t => t.trim()).filter(t => t)
    setTags(parsed.map(name => ({ name, color })))
  }

  const handleColorChange = (newColor) => {
    setColor(newColor)
    setTags(prev => prev.map(t => ({ ...t, color: newColor })))
  }

  const handleSubmit = () => {
    if (tags.length === 0) return
    onSave(tags)
    onClose()
  }

  const removeTag = (index) => {
    const newTags = [...tags]
    newTags.splice(index, 1)
    setTags(newTags)
    setInputValue(newTags.map(t => t.name).join(', '))
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[500px] overflow-hidden max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">批量新增标签</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6 space-y-5 flex-1 overflow-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              标签名称 <span className="text-gray-400 font-normal">（用逗号、空格或换行分隔）</span>
            </label>
            <textarea
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="例如：春节，促销，红包&#10;或者：春节 促销 红包"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">标签颜色</label>
            <div className="flex items-center gap-2">
              {tagColors.map(c => (
                <button
                  key={c}
                  onClick={() => handleColorChange(c)}
                  className={`w-7 h-7 rounded-full transition-all hover:scale-110
                    ${color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          {tags.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">预览 ({tags.length}个)</label>
              <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg min-h-[60px]">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-white text-sm"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.name}
                    <button
                      onClick={() => removeTag(index)}
                      className="ml-1 hover:bg-white/20 rounded p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={tags.length === 0}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg
                       disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            确定创建 {tags.length > 0 && `(${tags.length}个)`}
          </button>
        </div>
      </div>
    </div>
  )
}

// ============ 标签操作弹窗 ============
function TagModal({ visible, onClose, onSave, editingTag }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(tagColors[0])

  useEffect(() => {
    if (editingTag) {
      setName(editingTag.name)
      setColor(editingTag.color)
    } else {
      setName('')
      setColor(tagColors[0])
    }
  }, [editingTag, visible])

  const handleSubmit = () => {
    if (!name.trim()) return
    onSave({ name: name.trim(), color })
    onClose()
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[420px] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">
            {editingTag ? '编辑标签' : '新增标签'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">标签名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入标签名称"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">标签颜色</label>
            <div className="flex items-center gap-2">
              {tagColors.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full transition-all hover:scale-110
                    ${color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">预览</label>
            <span
              className="inline-block px-3 py-1.5 rounded-md text-white text-sm font-medium"
              style={{ backgroundColor: color }}
            >
              {name || '标签名'}
            </span>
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

// ============ 加入标签组弹窗 ============
function JoinGroupModal({ visible, onClose, onSave, tagGroups, selectedTag }) {
  const [selectedGroups, setSelectedGroups] = useState([])

  useEffect(() => {
    if (selectedTag) {
      setSelectedGroups(selectedTag.tagGroupIds || [])
    }
  }, [selectedTag])

  const toggleGroup = (groupId) => {
    setSelectedGroups(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    )
  }

  const handleSave = () => {
    onSave(selectedGroups)
    onClose()
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[400px] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-900">加入标签组</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-600 mb-4">
            将标签「{selectedTag?.name}」添加到以下标签组：
          </p>
          <div className="space-y-2">
            {tagGroups.map(group => (
              <div
                key={group.id}
                onClick={() => toggleGroup(group.id)}
                className="flex items-center gap-3 p-3 rounded-lg border border-gray-200
                           cursor-pointer hover:bg-gray-50 transition-colors"
              >
                {selectedGroups.includes(group.id) ? (
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                ) : (
                  <Square className="w-5 h-5 text-gray-300" />
                )}
                <span className="text-sm text-gray-700">{group.name}</span>
              </div>
            ))}
            {tagGroups.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">暂无自定义标签组</p>
            )}
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            确定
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

// ============ 左侧标签组列表 ============
function TagGroupList({ project, selectedGroupId, onSelectGroup, onAddGroup, onEditGroup, onDeleteGroup }) {
  const isEditable = project.editable
  const ungroupedTags = getUngroupedTags(project)
  const allGroups = [
    { id: '__ungrouped__', name: '未分组', isDefault: true, count: ungroupedTags.length },
    ...project.tagGroups.map(g => ({ ...g, count: getTagsByGroup(project, g.id).length }))
  ]

  return (
    <div className="w-56 border-r border-gray-200 bg-gray-50 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Folder className="w-4 h-4" />
          标签组
        </h3>
      </div>
      <div className="flex-1 overflow-auto p-2">
        {allGroups.map(group => (
          <div
            key={group.id}
            onClick={() => onSelectGroup(group.id)}
            className={`flex items-center justify-between px-3 py-2 rounded-lg mb-1 cursor-pointer
              transition-colors group
              ${selectedGroupId === group.id ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100 text-gray-700'}`}
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Tag className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="text-sm truncate">{group.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className={`text-xs px-1.5 py-0.5 rounded
                ${selectedGroupId === group.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                {group.count}
              </span>
              {isEditable && !group.isDefault && (
                <div className="hidden group-hover:flex items-center gap-0.5 ml-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); onEditGroup(group) }}
                    className="p-1 hover:bg-blue-100 rounded"
                  >
                    <Edit2 className="w-3 h-3 text-gray-500" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); onDeleteGroup(group) }}
                    className="p-1 hover:bg-red-100 rounded"
                  >
                    <Trash2 className="w-3 h-3 text-gray-500" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {isEditable && (
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={onAddGroup}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-sm
                       text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            新增标签组
          </button>
        </div>
      )}
    </div>
  )
}

// ============ 中间标签内容区 ============
function TagContent({ project, onAddTag, onBatchAddTag, onEditTag, onDeleteTag, onJoinGroup }) {
  const isEditable = project.editable
  const [search, setSearch] = useState('')

  // 构建所有标签组（未分组 + 自定义组）
  const ungroupedTags = getUngroupedTags(project)
  const allGroups = [
    { id: '__ungrouped__', name: '未分组', isDefault: true, tags: ungroupedTags },
    ...project.tagGroups.map(g => ({ ...g, tags: getTagsByGroup(project, g.id) }))
  ]

  // 过滤标签
  const filterTags = (tags) => {
    if (!search) return tags
    return tags.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
  }

  return (
    <div className="flex-1 flex flex-col bg-white min-w-0 h-full">
      {/* 头部 */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <h3 className="font-medium text-gray-900">全部标签</h3>
          <span className="text-sm text-gray-500">({project.tags.length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-48">
            <SearchInput value={search} onChange={setSearch} placeholder="搜索标签..." />
          </div>
          {isEditable && (
            <>
              <button
                onClick={() => onBatchAddTag()}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-white bg-green-600
                           hover:bg-green-700 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                批量创建
              </button>
              <button
                onClick={() => onAddTag()}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-white bg-blue-600
                           hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                新增标签
              </button>
            </>
          )}
        </div>
      </div>

      {/* 标签列表 - 按标签组分开展示 */}
      <div className="flex-1 overflow-auto p-6">
        {project.tags.length === 0 && !search ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Tag className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-sm">暂无标签</p>
            {isEditable && (
              <button
                onClick={() => onBatchAddTag()}
                className="mt-4 px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                立即创建
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {allGroups.map(group => {
              const filteredGroupTags = filterTags(group.tags)
              if (search && filteredGroupTags.length === 0) return null

              return (
                <div key={group.id}>
                  <div className="flex items-center gap-2 mb-3">
                    <Folder className="w-4 h-4 text-gray-400" />
                    <h4 className="text-sm font-medium text-gray-700">{group.name}</h4>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-gray-200 text-gray-500">
                      {filteredGroupTags.length}
                    </span>
                  </div>
                  {filteredGroupTags.length === 0 ? (
                    <p className="text-sm text-gray-400 pl-6">暂无标签</p>
                  ) : (
                    <div className="flex flex-wrap gap-2 pl-6">
                      {filteredGroupTags.map(tag => (
                        <div
                          key={tag.id}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg group"
                          style={{ backgroundColor: tag.color + '15', border: `1px solid ${tag.color}30` }}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: tag.color }}
                          />
                          <span className="text-sm font-medium text-gray-700">{tag.name}</span>
                          {isEditable && (
                            <div className="hidden group-hover:flex items-center gap-0.5 ml-1">
                              <button
                                onClick={() => onEditTag(tag)}
                                className="p-1 hover:bg-white/50 rounded"
                              >
                                <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                              </button>
                              <button
                                onClick={() => onDeleteTag(tag)}
                                className="p-1 hover:bg-white/50 rounded"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-gray-500" />
                              </button>
                              {!group.isDefault && (
                                <button
                                  onClick={() => onJoinGroup(tag)}
                                  className="p-1 hover:bg-white/50 rounded"
                                  title="加入其他标签组"
                                >
                                  <Folder className="w-3.5 h-3.5 text-gray-500" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ============ 右侧标签库详情（可滚动） ============
function TagLibraryInfo({ project }) {
  const infoItems = [
    { label: '项目名称', value: project.name },
    { label: '所属客户', value: project.customer },
    { label: '所属品牌', value: project.brand },
    { label: '所属产品', value: project.product },
    {
      label: '权限状态',
      value: project.editable ? '可编辑' : '仅查看',
      badge: project.editable ? '可编辑' : '仅查看',
      badgeClass: project.editable ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
    },
    { label: '标签数量', value: `${project.tags.length} 个` },
    { label: '标签组数量', value: `${project.tagGroups.length + 1} 个` },
  ]

  return (
    <div className="w-64 border-l border-gray-200 bg-gray-50 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Info className="w-4 h-4" />
          标签库详情
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {infoItems.map(item => (
          <div key={item.label} className="bg-white rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">{item.label}</p>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-900">{item.value}</p>
              {item.badge && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${item.badgeClass}`}>
                  {item.badge}
                </span>
              )}
            </div>
          </div>
        ))}

        {/* 标签组列表 */}
        <div className="bg-white rounded-lg p-3 mt-4">
          <p className="text-xs text-gray-500 mb-2">标签组列表</p>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm text-gray-700">
              <span>未分组</span>
              <span className="text-gray-400">{getUngroupedTags(project).length}</span>
            </div>
            {project.tagGroups.map(group => (
              <div key={group.id} className="flex items-center justify-between text-sm text-gray-700">
                <span>{group.name}</span>
                <span className="text-gray-400">{getTagsByGroup(project, group.id).length}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ============ 主页面 ============
export default function TagManagement() {
  const [projects, setProjects] = useState(mockProjects)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [selectedGroupId, setSelectedGroupId] = useState('__ungrouped__')

  // 弹窗状态
  const [tagGroupModal, setTagGroupModal] = useState({ visible: false, editing: null })
  const [batchTagModal, setBatchTagModal] = useState(false)
  const [tagModal, setTagModal] = useState({ visible: false, editing: null })
  const [joinGroupModal, setJoinGroupModal] = useState({ visible: false, tag: null })
  const [deleteModal, setDeleteModal] = useState({ visible: false, type: null, data: null })

  // 搜索
  const [searchQuery, setSearchQuery] = useState('')

  // 当前选中项目
  const selectedProject = projects.find(p => p.id === selectedProjectId)

  // 过滤后的项目列表
  const filteredProjects = searchQuery
    ? projects.filter(p =>
        p.name.includes(searchQuery) ||
        p.customer.includes(searchQuery) ||
        p.brand.includes(searchQuery) ||
        p.product.includes(searchQuery)
      )
    : projects

  // 选择项目
  const handleSelectProject = (projectId) => {
    setSelectedProjectId(projectId)
    setSelectedGroupId('__ungrouped__')
  }

  // 返回项目列表
  const handleBackToProjects = () => {
    setSelectedProjectId(null)
    setSelectedGroupId('__ungrouped__')
  }

  // 标签组操作
  const handleAddTagGroup = () => {
    setTagGroupModal({ visible: true, editing: null })
  }

  const handleEditTagGroup = (group) => {
    setTagGroupModal({ visible: true, editing: group })
  }

  const handleSaveTagGroup = (name) => {
    if (tagGroupModal.editing) {
      setProjects(prev => prev.map(p => {
        if (p.id !== selectedProjectId) return p
        return {
          ...p,
          tagGroups: p.tagGroups.map(g =>
            g.id === tagGroupModal.editing.id ? { ...g, name } : g
          )
        }
      }))
    } else {
      const newGroup = { id: `g${Date.now()}`, name, isDefault: false }
      setProjects(prev => prev.map(p => {
        if (p.id !== selectedProjectId) return p
        return { ...p, tagGroups: [...p.tagGroups, newGroup] }
      }))
    }
  }

  const handleDeleteTagGroup = (group) => {
    setDeleteModal({
      visible: true,
      type: 'group',
      data: group,
      title: '确认删除标签组',
      message: `确定要删除标签组「${group.name}」吗？该标签组下的标签将自动移至「未分组」。`
    })
  }

  const confirmDeleteTagGroup = () => {
    const groupId = deleteModal.data.id
    setProjects(prev => prev.map(p => {
      if (p.id !== selectedProjectId) return p
      return {
        ...p,
        tagGroups: p.tagGroups.filter(g => g.id !== groupId),
        tags: p.tags.map(t => ({
          ...t,
          tagGroupIds: t.tagGroupIds.filter(id => id !== groupId)
        }))
      }
    }))
    setDeleteModal({ visible: false, type: null, data: null })
    if (selectedGroupId === groupId) {
      setSelectedGroupId('__ungrouped__')
    }
  }

  // 标签操作
  const handleAddTag = () => {
    setTagModal({ visible: true, editing: null })
  }

  const handleBatchAddTag = () => {
    setBatchTagModal(true)
  }

  const handleEditTag = (tag) => {
    setTagModal({ visible: true, editing: tag })
  }

  const handleSaveTag = (tagData) => {
    if (tagModal.editing) {
      setProjects(prev => prev.map(p => {
        if (p.id !== selectedProjectId) return p
        return {
          ...p,
          tags: p.tags.map(t =>
            t.id === tagModal.editing.id ? { ...t, ...tagData } : t
          )
        }
      }))
    } else {
      const newTag = {
        id: `t${Date.now()}`,
        ...tagData,
        tagGroupIds: selectedGroupId === '__ungrouped__' ? [] : [selectedGroupId]
      }
      setProjects(prev => prev.map(p => {
        if (p.id !== selectedProjectId) return p
        return { ...p, tags: [...p.tags, newTag] }
      }))
    }
    setTagModal({ visible: false, editing: null })
  }

  const handleBatchSaveTag = (tags) => {
    const newTags = tags.map((tag, index) => ({
      id: `t${Date.now()}_${index}`,
      ...tag,
      tagGroupIds: selectedGroupId === '__ungrouped__' ? [] : [selectedGroupId]
    }))
    setProjects(prev => prev.map(p => {
      if (p.id !== selectedProjectId) return p
      return { ...p, tags: [...p.tags, ...newTags] }
    }))
    setBatchTagModal(false)
  }

  const handleDeleteTag = (tag) => {
    setDeleteModal({
      visible: true,
      type: 'tag',
      data: tag,
      title: '确认删除标签',
      message: `确定要删除标签「${tag.name}」吗？`
    })
  }

  const confirmDeleteTag = () => {
    setProjects(prev => prev.map(p => {
      if (p.id !== selectedProjectId) return p
      return {
        ...p,
        tags: p.tags.filter(t => t.id !== deleteModal.data.id)
      }
    }))
    setDeleteModal({ visible: false, type: null, data: null })
  }

  // 加入标签组
  const handleJoinGroup = (tag) => {
    setJoinGroupModal({ visible: true, tag })
  }

  const handleSaveJoinGroup = (selectedGroups) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== selectedProjectId) return p
      return {
        ...p,
        tags: p.tags.map(t =>
          t.id === joinGroupModal.tag.id ? { ...t, tagGroupIds: selectedGroups } : t
        )
      }
    }))
    setJoinGroupModal({ visible: false, tag: null })
  }

  return (
    <div className="space-y-6">
      {/* 顶部搜索区 - 仅在未选择项目时显示 */}
      {!selectedProject && (
        <div className="bg-white rounded-xl border border-gray-200 px-6 py-4">
          <div className="max-w-md">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="搜索客户名称、品牌名称、产品名称或项目名称..."
            />
          </div>
        </div>
      )}

      {/* 默认状态：项目卡片列表 */}
      {!selectedProject && (
        <div>
          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Folder className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">暂无匹配项目</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isSelected={false}
                  onClick={() => handleSelectProject(project.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 详情状态：三栏布局 */}
      {selectedProject && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden"
             style={{ height: 'calc(100vh - 280px)', minHeight: '500px' }}>
          {/* 顶部返回栏 */}
          <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-3">
              <button
                onClick={handleBackToProjects}
                className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4" />
                返回项目列表
              </button>
              <span className="text-gray-300">|</span>
              <span className="text-sm font-medium text-gray-900">{selectedProject.name}</span>
            </div>
          </div>

          {/* 三栏内容 */}
          <div className="flex h-full" style={{ height: 'calc(100% - 48px)' }}>
            {/* 左侧：标签组列表 */}
            <TagGroupList
              project={selectedProject}
              selectedGroupId={selectedGroupId}
              onSelectGroup={setSelectedGroupId}
              onAddGroup={handleAddTagGroup}
              onEditGroup={handleEditTagGroup}
              onDeleteGroup={handleDeleteTagGroup}
            />

            {/* 中间：标签内容区 */}
            <TagContent
              project={selectedProject}
              onAddTag={handleAddTag}
              onBatchAddTag={handleBatchAddTag}
              onEditTag={handleEditTag}
              onDeleteTag={handleDeleteTag}
              onJoinGroup={handleJoinGroup}
            />

            {/* 右侧：标签库详情 */}
            <TagLibraryInfo project={selectedProject} />
          </div>
        </div>
      )}

      {/* 弹窗 */}
      <TagGroupModal
        visible={tagGroupModal.visible}
        onClose={() => setTagGroupModal({ visible: false, editing: null })}
        onSave={handleSaveTagGroup}
        editingGroup={tagGroupModal.editing}
      />

      <BatchTagModal
        visible={batchTagModal}
        onClose={() => setBatchTagModal(false)}
        onSave={handleBatchSaveTag}
      />

      <TagModal
        visible={tagModal.visible}
        onClose={() => setTagModal({ visible: false, editing: null })}
        onSave={handleSaveTag}
        editingTag={tagModal.editing}
      />

      <JoinGroupModal
        visible={joinGroupModal.visible}
        onClose={() => setJoinGroupModal({ visible: false, tag: null })}
        onSave={handleSaveJoinGroup}
        tagGroups={selectedProject?.tagGroups || []}
        selectedTag={joinGroupModal.tag}
      />

      <DeleteModal
        visible={deleteModal.visible}
        onClose={() => setDeleteModal({ visible: false, type: null, data: null })}
        onConfirm={deleteModal.type === 'group' ? confirmDeleteTagGroup : confirmDeleteTag}
        title={deleteModal.title}
        message={deleteModal.message}
      />
    </div>
  )
}
