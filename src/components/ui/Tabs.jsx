export default function Tabs({ tabs, activeTab, onChange, accentColor = '#3B82F6' }) {
  return (
    <div className="flex gap-1 p-1 bg-white/[0.04] rounded-xl border border-white/[0.06]">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex-1 justify-center ${
              isActive
                ? 'text-white shadow-lg'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.04]'
            }`}
            style={isActive ? { backgroundColor: accentColor + '22', color: 'white' } : {}}
          >
            {tab.icon && <span className="text-base">{tab.icon}</span>}
            {tab.label}
            {tab.count !== undefined && (
              <span
                className="text-xs px-1.5 py-0.5 rounded-full"
                style={isActive ? { backgroundColor: accentColor + '40' } : { backgroundColor: 'rgba(255,255,255,0.08)' }}
              >
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
