import React from 'react'
import {
  X,
  Tag,
  Calendar,
  Eye,
  Download,
  Copy,
  Trash2,
  Image as ImageIcon,
} from 'lucide-react'

export default function MaterialDetail({ material, onClose }) {
  if (!material) return null

  return (
    <aside className="w-80 flex-shrink-0 bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-gray-900">素材详情</span>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        <ImageIcon className="w-16 h-16 text-gray-400" />
      </div>

      <div className="p-4 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{material.name}</h3>
          <p className="text-sm text-gray-500">{material.format} · {material.size}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">尺寸</p>
            <p className="text-sm font-medium text-gray-900">{material.width} × {material.height}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">分类</p>
            <p className="text-sm font-medium text-gray-900">{material.category}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">浏览</p>
            <p className="text-sm font-medium text-gray-900">{material.views}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 mb-1">下载</p>
            <p className="text-sm font-medium text-gray-900">{material.downloads}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-2 flex items-center gap-1">
            <Tag className="w-4 h-4" />
            标签
          </p>
          <div className="flex flex-wrap gap-2">
            {material.tags.map(tag => (
              <span key={tag} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          上传于 {material.createdAt}
        </div>

        <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-2">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-1">
            <Eye className="w-4 h-4" />
            预览
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-1">
            <Download className="w-4 h-4" />
            下载
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-1">
            <Copy className="w-4 h-4" />
            复制
          </button>
          <button className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 flex items-center justify-center gap-1">
            <Trash2 className="w-4 h-4" />
            删除
          </button>
        </div>
      </div>
    </aside>
  )
}
