import React from "react";
import Tips from "../components/Tips";

class Sell extends React.Component {
  render() {
    return (
      <div>

        <div className="sell-section">
          <img src="lib/salja.png" alt="Säljbild" />
        </div>

        <div className="sökväg">
          <p><a href="/">HEM</a> / SÄLJ</p>
        </div>

        <section className="anledningar">
          <ul>
            <li>Trygg och smidig affär</li>
            <li>Bästa priset</li>
            <li>Snabb hantering</li>
            <li>Hållbart val</li>
          </ul>
        </section>

        <div className="salj">
          <h3>Att sälja till Pryl 1900</h3>
          <div className="step-container">
            <div className="step">
              <h4>KONTAKTA</h4>
              <p>Samla dina föremål och skicka bilder till Micke för en snabb bedömning.</p>
              <img src="lib/camera.png" alt="" />
            </div>

            <div className="step">
              <h4>Besök eller Boka</h4>
              <p>Kom till butiken och lämna eller boka hämtning av större mängder.</p>
              <img src="lib/house.png" alt="" />
            </div>

            <div className="step">
              <h4>Värdering</h4>
              <p>Vi gör en bedömning av föremålens värde och kommer överens om pris.</p>
              <img src="lib/price.png" alt="" />
            </div>

            <div className="step">
              <h4>Betalning</h4>
              <p>Få betalt via banköverföring, Swish eller kontant.</p>
              <img src="lib/card.png" alt="" />
            </div>
          </div>
        </div>

        <Tips />

        <section className="formu" id="formu">
          <div className="form-rubrik">
            <h3>Fyll i formuläret för snabb värdering</h3>
          </div>

          <div className="form-container">
            <form
              className="formulär"
              action="/submit-form"
              method="POST"
              encType="multipart/form-data"
            >
              <label htmlFor="name"></label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Ditt namn..."
              />

              <label htmlFor="email"></label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="Din e-postadress..."
              />

              <label htmlFor="message"></label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="Ditt meddelande..."
              ></textarea>

              <label htmlFor="photos">Bifoga bilder</label>
              <input
                type="file"
                id="photos"
                name="photos"
                accept="image/*"
                multiple
              />

              <button type="submit">Skicka</button>
            </form>
          </div>
        </section>
      </div>
    );
  }
}

export default Sell;
