import { FiGrid, FiUsers, FiCheckSquare, FiCalendar, FiLogOut, FiSettings, FiChevronRight, FiX } from "react-icons/fi";
import "../../../public/assets/css/Sidebar.css";

function Sidebar({ isCollapsed, onToggleSidebar }) {
    const menuItems = [
        { icon: <FiGrid />, label: "Dashboard", active: true },
        { icon: <FiUsers />, label: "Members" },
        { icon: <FiCheckSquare />, label: "Tasks" },
        { icon: <FiCalendar />, label: "Calendar" },
        { icon: <FiSettings />, label: "Settings" },
    ];

    return (
        <aside className={`sidebar ${isCollapsed ? 'collapsed' : 'mobile-open'}`}>
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-icon">TM</div>
                    {!isCollapsed && <span className="logo-text">TaskMaster</span>}
                </div>
                <button className="close-sidebar-btn" onClick={onToggleSidebar}>
                    <FiX />
                </button>
            </div>

            <div className="sidebar-content">
                <nav className="navigation">
                    {!isCollapsed && <div className="nav-section-title">Main Navigation</div>}
                    <ul className="nav-list">
                        {menuItems.map((item, index) => (
                            <li key={index} className={`nav-item ${item.active ? 'active' : ''}`} title={isCollapsed ? item.label : ''}>
                                <span className="nav-icon">{item.icon}</span>
                                {!isCollapsed && <span className="nav-label">{item.label}</span>}
                                {!isCollapsed && item.active && <FiChevronRight className="active-indicator" />}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="avatar">AD</div>
                    {!isCollapsed && (
                        <div className="user-info">
                            <span className="user-name">Admin User</span>
                            <span className="user-role">Administrator</span>
                        </div>
                    )}
                </div>
                {!isCollapsed && (
                    <button className="logout-btn" title="Logout">
                        <FiLogOut />
                    </button>
                )}
            </div>
        </aside>
    );
}

export default Sidebar;