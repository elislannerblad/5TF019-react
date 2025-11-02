import React from "react";
import { Link } from "react-router-dom";
import Hover from "../components/Hover";
import RandomImg from "../components/RandomImg";

class Home extends React.Component {
	render() {
		return (
			<>
				<RandomImg />

				<div className="description">
					<p className="full-text">
						Välkommen till Pryl 1900 – Umeås antikaffär sedan 2013. Vi erbjuder ett noggrant utvalt sortiment av tidlös
						design, antikviteter,<br />
						retro och spännande kuriosa. Här hittar du föremål från alla epoker, från klassiska
						skatter till moderna detaljer, alltid med <br />
						fokus på kvalitet och stil. <br />
						Letar du efter en unik inredningsdetalj, en designklassiker eller ett personligt fynd?
						Hos oss finns det lilla extra som gör <br />
						skillnad – och alltid till rimliga priser.
					</p>

					<p className="short-text">
						Välkommen till Pryl 1900 – Umeås antikaffär sedan 2013. Vi erbjuder ett noggrant utvalt sortiment av tidlös
						design, antikviteter,<br />
						retro och spännande kuriosa.
					</p>
				</div>

				<div class="menu">
					<nav>
						<ul>
							<li><Link to="/products">Produkter</Link></li>
							<li><Link to="/sell">Sälj</Link></li>
							<li><Link to="/produkter">Tjänster</Link></li>
							<li><Link to="/about">Om oss</Link></li>
							<li><Link to="/produkter">Villkor</Link></li>
						</ul>
					</nav>
				</div>


				<section class="newin">
					<h3>Nyinkommet</h3>
					<div class="image-container">
						<div class="servering">
							<a href="/products">
								<h4>Servering</h4>
							</a>
							<a href="/products"><img src="lib/porslin.jpg" alt="" /></a>
						</div>
						<div class="furniture">
							<a href="/products">
								<h4>Möbler</h4>
							</a>
							<a href="/products"><img src="lib/ladersoffa.jpg" alt="" /></a>
						</div>
					</div>
				</section>


				<section class="stadning">
					<h3>Tömning & Städning</h3>

					<div class="stadning-container">
						<div class="review-container">
							<div class="review">
								<p>
									“Snabbt omhändertagande, kompetent genomfört, lyhörd <br /> kommunikation och bra att ha att <br />
									göra med.
									Mycket nöjda över <br /> resultatet och hela processen från <br /> kontakt till slutfört arbete.”
								</p>
								<img src="lib/recension.png" alt="" />
							</div>

							<div class="review">
								<p>
									“Ett seriöst företag som levererar <br /> bästa service. Så nöjd med <br /> storstädningen.”
								</p>
								<img src="lib/recension2.png" alt="" />
							</div>
						</div>
						<div class="service-info">
							<ul>
								<li>Uppköp av dödsbon, samlingar och mindre partier i Umeå, Örnsköldsvik och Skellefteå.</li>
								<li>Fokus på antikviteter, retro och design av hög kvalitet.</li>
								<li>Professionella tjänster för tömning, återvinning och bortforsling av skräp.</li>
								<li>Flyttstädning utförd av Ärlebo Företagsstäd.</li>
							</ul>
							<p><a href="tjanster.html">Läs mer om våra tjänster</a></p>
						</div>
					</div>
				</section>

				<article class="vinyl">
					<div class="vinyl-container">

						<div class="vinyl-image">
							<img src="lib/vinyl.png" alt="Vinylskiva med turntable" class="vinyl-image-img" />
						</div>

						<div class="vinyl-text">
							<h3><i>"Vinyl: För dig som tycker att musik ska vara lika tidlös som din stil."</i></h3>
							<p>I vår butik hittar du ett handplockat urval av klassiska album och sällsynta <br />
								skatter från olika genrer – från rockens råa energi till jazzens smidiga toner <br />
								och popens tidlösa refränger. Varje skiva berättar en historia, <br />
								och vi är här för att hjälpa dig hitta din.
							</p>
						</div>

					</div>
				</article>

				<article class="ad">
					<div class="ad.container">
						<a href="https://www.fulgentin.se/"><img src="lib/fulgentin.png" alt="" /></a>
						<p>Stolt återförsäljare av <a href="https://www.fulgentin.se/">Fulgentin</a>, ett väl beprövat polermedel
							som <br />
							fungerar på trärena ytor, lackade, ytor, bakelit, plast med mera.</p>
					</div>
				</article>

				<div className="grön">
					<Hover src="/lib/greenearth.mp4" loop muted playsInline />
					<p>Välj second hand – spara resurser och skona miljön!</p>
				</div>

				<div class="copyright">
					<p>&copy; PRYL 1900</p>
				</div>

			</>
		);
	}
}

export default Home;
