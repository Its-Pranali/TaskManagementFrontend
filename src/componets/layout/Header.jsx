import { FiSearch, FiMoon, FiBell, FiSettings, FiMenu } from "react-icons/fi";
import "../../../public/assets/css/HeaderStyle.css";

function Header({ onToggleSidebar, isSidebarCollapsed }) {
    return (
        <header className={`header ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <div className="header-left">
                <button className="toggle-btn" onClick={onToggleSidebar}>
                    <FiMenu />
                </button>
                
                <div className="search-container">
                    <FiSearch className="search-icon" />
                    <input type="text" placeholder="Search..." className="search-input" />
                    <div className="search-shortcut">
                        <span>⌘ K</span>
                    </div>
                </div>
            </div>

            <div className="header-right">
                <div className="action-icons">
                    <button className="action-btn" title="Dark Mode">
                        <FiMoon />
                    </button>
                    <button className="action-btn" title="Settings">
                        <FiSettings />
                    </button>
                    <button className="action-btn notification-btn" title="Notifications">
                        <FiBell />
                        <span className="notification-dot"></span>
                    </button>
                </div>
                
                <div className="user-profile-header">
                    <img 
                        src="/assets/images/user_avatar.png" 
                        alt="User Avatar" 
                        className="header-avatar"
                    />
                </div>
            </div>
        </header>
    );
}

export default Header;