import React, { useState } from 'react'
import Header from './components/Header'
import MaterialSearch from './pages/MaterialSearch'
import MaterialOverview from './pages/MaterialOverview'
import TagManagement from './pages/TagManagement'
import FileManagement from './pages/FileManagement'
import AuditSummary from './pages/AuditSummary'
import {
  Search,
  LayoutGrid,
  BarChart3,
  Tag,
  FolderIcon,
  FileText,
} from 'lucide-react'

const navItems = [
  { name: '素材查找', icon: Search },
  { name: '素材概览', icon: LayoutGrid },
  { name: '标签管理', icon: Tag },
  { name: '文件管理', icon: FolderIcon },
  { name: '卡审总结', icon: BarChart3 },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('素材查找')

  const renderPage = () => {
    switch (activeTab) {
      case '素材查找':
        return <MaterialSearch />
      case '素材概览':
        return <MaterialOverview onNavigate={setActiveTab} />
      case '标签管理':
        return <TagManagement />
      case '文件管理':
        return <FileManagement />
      case '卡审总结':
        return <AuditSummary />
      default:
        return <MaterialSearch />
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        {/* 左侧导航 */}
        <nav className="w-48 bg-white border-r border-gray-200 min-h-[calc(100vh-56px)]">
          <div className="p-4 space-y-1">
            {navItems.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => setActiveTab(name)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === name
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                {name}
              </button>
            ))}
          </div>
        </nav>

        {/* 主内容区 */}
        <div className="flex-1 px-6 py-4">
          <div className="max-w-[1400px] mx-auto">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  )
}
