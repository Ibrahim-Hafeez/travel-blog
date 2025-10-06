function Header() {
    return (
        <div>
            <header style={{ background: "#3498db", height: 100, padding: 10, display: "flex", flexDirection: "column" }}>
                <nav>
                    <ul style={{ display: "flex", justifyContent: "flex-end", gap: 15, listStyle: "none", color: "white", alignItems: "flex-start" }}>
                        <li>Home</li>
                        <li>About</li>
                        <li>Blog</li>
                        <li>Contact</li>
                    </ul>
                </nav>
                <h2 style={{ color: "white", textAlign: "center", marginTop: 20 }}>Travelling is the best relaxation</h2>
            </header>
        </div>
    )
}

export default Header;