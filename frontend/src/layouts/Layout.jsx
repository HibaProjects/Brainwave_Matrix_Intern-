import React from 'react';
import { Outlet } from 'react-router-dom';
function Layout(props) {
    return (
        <div>
            {/* <header>Header</header> */}
            <main><Outlet/></main>
        </div>
    );
}

export default Layout;
