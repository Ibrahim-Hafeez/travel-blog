function Footer() {
    return (
        <div style={{ background: "red" }}>
            <footer style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                <p style={{ marginTop: 30}}>hafeez@gmail.com</p>
                <ul>
                    <li style={{ listStyle: "none", display: "flex", gap: 20, marginTop: 10 }}>
                        <a href="instagram.com" style={{ textDecoration: "none" }}>Instagram</a>
                        <a href="whatsapp.com" style={{ textDecoration: "none" }}>WhatsApp</a>
                    </li>
                </ul>
            </footer>
        </div>
    )
}

export default Footer;