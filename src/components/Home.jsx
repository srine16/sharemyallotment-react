export default function Home() {
  return (
    <div className="homePage">
      <h1>Welcome to ShareMyAllotment</h1>

      <p>
        This community platform connects allotment owners with local people who
        want to buy or sell fresh produce directly. Browse available produce,
        register to join the community, or list your own items for others to enjoy!
      </p>

      <div className="homeFeatures">
        <div className="featureBox">
          <h3>🌱 Fresh Local Produce</h3>
          <p>Find vegetables, fruits, herbs and more — all grown locally.</p>
        </div>

        <div className="featureBox">
          <h3>🤝 Buy or Sell Easily</h3>
          <p>Register as a buyer or seller and connect instantly.</p>
        </div>

        <div className="featureBox">
          <h3>🏡 Support Community Gardens</h3>
          <p>Your participation helps sustain local allotment communities.</p>
        </div>
      </div>
    </div>
  );
}
