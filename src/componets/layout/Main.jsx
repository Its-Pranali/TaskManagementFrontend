import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "../../../public/assets/css/MainStyle.css";

function Main({ children }) {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(window.innerWidth <= 768);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    return (
        <div className={`layout-wrapper ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <Sidebar isCollapsed={isSidebarCollapsed} onToggleSidebar={toggleSidebar} />
            <div className="main-content">
                <Header onToggleSidebar={toggleSidebar} isSidebarCollapsed={isSidebarCollapsed} />
                <div className="content-body">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Main;
