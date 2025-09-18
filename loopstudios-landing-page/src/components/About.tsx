

export default function About () {
    return (
        <section className="about-container">
            <picture>
                <source media="(min-width: 768px)" srcSet="/desktop/image-interactive.jpg" />
                <img src="/mobile/image-interactive.jpg" alt="interactive" />
            </picture>
            <div className="about-container-description">
            <h2>
                The Leader in Interactive VR
            </h2>
            <p className="text-black">
                Founded in 2011, Loopstudios has been producing world-class virtual reality projects for some of the best companies around the globe. Our award-winning creations have transformed businesses through digital experiences that bind to their brand.
            </p>
            </div>
      </section>
    )
}