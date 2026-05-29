const HeroPage = () => {
  return (
    <section className="section-main">
      <section className="container grid grid-2-cols">
        <div className="hero-content">
          <h2>All your Files in One Secure Location.</h2>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis corporis omnis maxime libero possimus, voluptatem quos voluptatibus quod distinctio delectus velit nobis perspiciatis.</p>
          <button>Get Started</button>
        </div>
        <div className="hero-image">
          <img
            className="banner-image"
            src="./image.png"
            alt="Illustration"
            width="80%"
          />
        </div>
      </section>
    </section>
  );
};

export default HeroPage;
