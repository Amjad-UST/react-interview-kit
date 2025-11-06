import React, { useState, useRef } from "react";
import "./Tabs.css"

interface Tab {
    id: number,
    label: string,
    content: React.ReactNode
}
interface TabsProps {
    tabs: Tab[]
}
const Tabs: React.FC<TabsProps> = ({ tabs }) => {
    const [activeTabIndex, setActiveTabIndex] = useState<number>(1);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowRight") {
            const nextTab = activeTabIndex === tabs.length  ? 1 : activeTabIndex + 1
            setActiveTabIndex(nextTab)
            tabRefs.current[nextTab]?.focus();
        }
        if (event.key === "ArrowLeft") {
            const prevTab = activeTabIndex === 1 ? tabs.length : activeTabIndex - 1;
            setActiveTabIndex(prevTab);
            tabRefs.current[prevTab]?.focus();
        }
    }
    return (
        <div>
            <div className="tabs-container" role="tablist" tabIndex={0} onKeyDown={handleKeyDown}>
                {tabs.map((tab) => (
                    <button
                        ref={(el) => {
                            tabRefs.current[tab.id] = el
                        }}
                        data-testid={`tab-button-${tab.id}`} key={tab.id} id={`tab-${tab.id}`} className={`tab-button ${activeTabIndex === tab.id ? "active" : ""}`} onClick={() => setActiveTabIndex(tab.id)}>
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="tab-content" data-testid={`tab-${tabs[activeTabIndex - 1].id}-content`}>
                {tabs[activeTabIndex - 1].content}
            </div>
        </div>
    )
}
export default Tabs