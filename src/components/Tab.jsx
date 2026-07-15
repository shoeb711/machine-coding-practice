import { useState } from "react";

const TAB_DATA = [
  { id: 1, label: "Tab 1", content: "Content for tab 1" },
  { id: 2, label: "Tab 2", content: "Content for tab 2" },
  { id: 3, label: "Tab 3", content: "Content for tab 3" },
];

const TabItem = ({ tab, onTabClick, isActive }) => {
  return (
    <div>
      <button
        aria-selected={isActive}
        className={`border px-2 py-1 ${
          isActive ? "bg-blue-500 text-white" : ""
        }`}
        onClick={() => onTabClick(tab.id)}
      >
        {tab.label}
      </button>
    </div>
  );
};

const Tab = () => {
  const [activeTab, setActiveTab] = useState(TAB_DATA[0].id);

  const activeTabData = TAB_DATA.find((tab) => tab.id === activeTab);

  function handleTabClick(tabId) {
    setActiveTab(tabId);
  }

  return (
    <>
      <div className="flex items-center gap-5 mt-5">
        {TAB_DATA.map((tab) => (
          <TabItem
            key={tab.id}
            tab={tab}
            onTabClick={handleTabClick}
            isActive={tab.id === activeTab}
          />
        ))}
      </div>

      <div>
        <p>{activeTabData.content}</p>
      </div>
    </>
  );
};
export default Tab;
