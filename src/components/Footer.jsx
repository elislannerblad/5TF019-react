import React from "react";

class Footer extends React.Component {
	render() {
		return (
			<footer>
				<div className="low-banner">
					<section className="social-media">
						<h4>HITTA OSS</h4>
						<a href="https://www.instagram.com/pryl1900/?hl=sv">INSTAGRAM</a>
						<a href="https://www.facebook.com/watch/?v=1840811606005931">FACEBOOK</a>
					</section>
					<section className="questions">
						<h4>HAR DU FRÅGOR?</h4>
						<p>FAQ</p>
						<p>KONTAKTA OSS</p>
					</section>
					<section className="payment-methods">
						<h4>BETALNING</h4>
						<p>&#174; SWISH</p>
						<p>&#174; MASTERCARD / &#174;VISA</p>
					</section>

					<section className="address">
						<h4>UMEÅ</h4>
						<p>
							KUNGSGATAN 92, 903 31 <br />{" "}
							<a href="https://www.google.com/maps?q=Kungsgatan+92,+Umeå">TILL KARTA</a>
						</p>
					</section>
				</div>
			</footer>
		);
	}
}

export default Footer;