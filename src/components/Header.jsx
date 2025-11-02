import React from "react";
import { Link } from "react-router-dom";

class Header extends React.Component {
	state = { contactOpen: false, faqOpen: false };

	closeAll = () => this.setState({ contactOpen: false, faqOpen: false });
	toggleContact = () => this.setState(s => ({ contactOpen: !s.contactOpen, faqOpen: false }));
	toggleFaq = () => this.setState(s => ({ faqOpen: !s.faqOpen, contactOpen: false }));

	render() {
		const { contactOpen, faqOpen } = this.state;
		const showOverlay = contactOpen || faqOpen;

		return (
			<header>
				<div className="banner">
					<Link to="/">
						<img src="/lib/pryl1900.png" className="logo" alt="Hem" />
					</Link>

					<div className="nav-container">
						<img src="/lib/SwedenFlag.png" className="sweflag" alt="Svenska" />
						<nav>
							<ul>
								<li>
									<button
										id="contact-button"
										onClick={this.toggleContact}
										aria-expanded={contactOpen}
										aria-controls="contact-menu"
									>
										Kontakt
									</button>
								</li>
								<li>
									<button
										id="faq-btn"
										onClick={this.toggleFaq}
										aria-expanded={faqOpen}
										aria-controls="faq"
									>
										FAQ
									</button>
								</li>
								<li>
									<button id="varukorg-btn">Varukorg</button>
								</li>
							</ul>
						</nav>
					</div>
				</div>

				<div
					id="contact-menu"
					className={`contact-menu ${contactOpen ? "show" : ""}`}
					role="dialog"
					aria-labelledby="contact-button"
					onClick={(e) => e.stopPropagation()}
				>
					<div className="contact-content">
						<h2>Kontaktinformation</h2>
						<div><p>Telefon: 012-3456789</p></div>
						<div><p>Email: info@pryl1900.se</p></div>
						<div>
							<p>
								Adress:{" "}
								<a href="https://www.google.com/maps?q=Kungsgatan+92,+Umeå" target="_blank" rel="noreferrer">
									Kungsgatan 92, 903 31 Umeå
								</a>
							</p>
						</div>
						<div className="viaformu">
							<p>
								Om du har bilder på objekt för värdering eller andra produktfrågor kan du kontakta oss via vårt{" "}
								<Link to="/salj#formu">formulär</Link>
							</p>
						</div>
					</div>

				</div>

				<div
					id="faq"
					className={`faq ${faqOpen ? "show" : ""}`}
					role="dialog"
					aria-labelledby="faq-btn"
					onClick={(e) => e.stopPropagation()}
				>
					<h2>Vanliga frågor (FAQ)</h2>

					<div className="faq-item">
						<div className="question">Vad säljer butiken?</div>
						<div className="answer">Butiken säljer endast begagnade varor, inklusive möbler, inredning och andra prylar.</div>
					</div>

					<div className="faq-item">
						<div className="question">Vilka betalningsmetoder accepterar ni?</div>
						<div className="answer">Vi accepterar kortbetalning och Swish.</div>
					</div>

					<div className="faq-item">
						<div className="question">Kan jag byta eller returnera en vara?</div>
						<div className="answer">Nej, ingen bytesrätt/garanti på begagnade varor. Inspektera varan före köp.</div>
					</div>

					<div className="faq-item">
						<div className="question">Var ligger butiken?</div>
						<div className="answer">Pryl 1900 finns på Kungsgatan 92 i Umeå.</div>
					</div>

					<div class="omoss-container">
						<h2>Om oss</h2>
						<p>
							<i>"Min passion är att ständigt lära mig mer om äldre föremål, träffa intressanta människor och återvinna så mycket som möjligt. Jag jobbar enbart med antikviteter och fina föremål, vilket gör att jag kan fokusera på det till 100%.</i>
						</p>
						<p>
							<i>	Efter 12 år i butiken har jag byggt upp en gedigen kunskap och kan erbjuda dig en trygg affär. Jag driver verksamheten med min kärbo och får ibland hjälp av vänner, exempelvis vid tunga lyft."
							</i>
						</p>
						<p>
							/Micke
						</p>
					</div>

				</div>

				{showOverlay && <div id="overlay" className="overlay show" onClick={this.closeAll} />}
			</header>
		);
	}
}

export default Header;
