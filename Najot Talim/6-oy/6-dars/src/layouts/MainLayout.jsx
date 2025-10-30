import React from 'react'

function MainLayout({ children }) {
    return (
        <div>
            <header>
                <h4>Header</h4>
            </header>

            {children}

            <footer>
                <h5>Footer</h5>
            </footer>
        </div>
    )
}

export default MainLayout