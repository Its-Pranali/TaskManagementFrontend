import Sidebar from "./Sidebar";
import Header from "./Header";

function Main({ children }) {
    return (
        <div className="layout-wrapper">
            <Sidebar />
            <div className="main-content">
                <Header />
                <div className="content-body">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Main;