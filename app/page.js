export default function Home() {
  return (<div className="container">
    <div className="hero"><p className="eyebrow">Est. For Those Who Value Provenance</p><h1>Motor cars, verified before they are listed.</h1><p className="hero-sub">Axios is a marketplace for motor cars built on verified provenance. No vehicle is published until its identity, documents and history have been examined and approved.</p><div className="row" style={{ marginTop: 28 }}><a href="/buyer"><button>View Available Cars</button></a><a href="/partner"><button className="gold">Partnership Programme</button></a></div></div>
    <h2>How Axios Works</h2><p>Three parties. One clear process. The buyer is protected at every stage.</p>
    <div className="grid">
      <div className="card"><p className="eyebrow">01</p><h3>The Seller Provides Proof</h3><p>Identity, vehicle title, registration, inspection, photographs and video are submitted for examination. Only a complete record proceeds.</p></div>
      <div className="card"><p className="eyebrow">02</p><h3>The Buyer Chooses</h3><p>The buyer selects a payment method and a verified Partner to hold the funds. The choice rests entirely with the buyer.</p></div>
      <div className="card"><p className="eyebrow">03</p><h3>Funds Are Held In Escrow</h3><p>Payment is held by the Partner in United States dollars. The seller receives nothing until delivery is confirmed by the buyer.</p></div>
    </div>
    <div className="divider" />
    <h2>Our Standard</h2><p>We publish only what we can verify. If a vehicle cannot be fully verified, it is not published. This is not a preference. It is our policy.</p>
  </div>);
}