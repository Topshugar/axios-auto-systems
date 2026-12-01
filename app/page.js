export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <p className="eyebrow">Established For Those Who Value Provenance</p>
        <h1>Motor cars, verified before they are listed.</h1>
        <p className="hero-sub">Axios is a marketplace for motor cars founded upon verified provenance. No motor car is published until its identity, documents and history have been examined and approved.</p>
        <div className="row" style={{ marginTop: 28 }}>
          <a href="/buyer"><button>View Available Motor Cars</button></a>
          <a href="/partner"><button className="gold">Partnership Programme</button></a>
        </div>
      </div>
      <h2>How Axios Works</h2>
      <p>Three parties. One clear process. The buyer is protected at every stage.</p>
      <div className="grid">
        <div className="card">
          <p className="eyebrow">01</p>
          <h3>The Seller Provides Proof</h3>
          <p>Identity, motor car title, registration, inspection, photographs and film are submitted for examination. Only a complete record shall proceed.</p>
        </div>
        <div className="card">
          <p className="eyebrow">02</p>
          <h3>The Buyer Makes The Choice</h3>
          <p>The buyer selects a method of payment and a verified Partner to hold the funds. The choice rests entirely with the buyer.</p>
        </div>
        <div className="card">
          <p className="eyebrow">03</p>
          <h3>Funds Are Held In Escrow</h3>
          <p>Payment is held by the Partner in United States dollars. The seller shall receive nothing until delivery has been confirmed by the buyer.</p>
        </div>
      </div>
      <div className="divider" />
      <h2>Our Standard</h2>
      <p>We publish only that which we can verify. Should a motor car fail to be fully verified, it shall not be published. This is not a preference. It is our policy.</p>
      <p>Axios is derived from the Greek word meaning worthy of trust. We intend to honour that meaning in every transaction.</p>
    </div>
  );
}