function Blog() {
    return (
        <div style={{ background: "violet" }}>
            <section>
                <h2 style={{ textAlign: "center" }}>Blog Posts</h2>
                <article style={{ textAlign: "center", marginTop: 30 }}>
                    <h3>Exploring the Alps</h3>
                    <p>A breathtaking journey through snow-covered mountains.</p>
                </article>
                <article style={{ textAlign: "center", marginTop: 15 }}>
                    <h3>Beach Life in Bali</h3>
                    <p>Relaxing vibes and beautiful sunsets on the Indonesian coast.</p>
                </article>
                <article style={{ textAlign: "center", marginTop: 15 }}>
                    <h3>Culture in Kyoto</h3>
                    <p>Temples, traditions, and tea in Japan's historical city.</p>
                </article>
            </section>
        </div>
    )
}

export default Blog;