import React, { useState } from "react";
import "./Tabs.css"

interface Tab {
    label: string,
    content: React.ReactNode
}
interface TabsProps {
    tabs: Tab[]
}
const Tabs: React.FC<TabsProps> = ({ tabs }) => {
    const [activeTabIndex, setActiveTabIndex] = useState<number>(0)
    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowRight") {
            const nextTab = activeTabIndex === tabs.length - 1 ? 0 : activeTabIndex + 1
            setActiveTabIndex(nextTab)
            const btn = document.getElementById(`tab-${nextTab}`);
            btn?.focus;
        }
        if (event.key === "ArrowLeft") {
            const prevTab = activeTabIndex === 0 ? tabs.length - 1 : activeTabIndex - 1;
            setActiveTabIndex(prevTab)
            const btn = document.getElementById(`tab-${prevTab}`);
            btn?.focus;
        }
    }
    return (
        <div>
            <div className="tabs-container" role="tablist" tabIndex={0} onKeyDown={handleKeyDown}>
                {tabs.map((tab, index) => (
                    <button id={`tab-${index}`} className={`tab-button ${activeTabIndex === index ? "active" : ""}`} onClick={() => setActiveTabIndex(index)}>
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="tab-content">
                {tabs[activeTabIndex].content}
            </div>
        </div>
    )
}
export default Tabs