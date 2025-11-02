import React from "react";

class Products extends React.Component {
	render() {
		return (
			<div>
				<section className="tema">
					<img src="lib/fatoljer.png" alt="Fatöljer" />
				</section>

				<div className="sökväg">
					<p>
						<a href="/">HEM</a> / <a href="/produkter">PRODUKTER</a> / ALLA PRODUKTER
					</p>
				</div>

				<section class="brands">
					<ul>
						<li>Dux</li>
						<li>Firma Svenskt Tenn</li>
						<li>Gustavsberg</li>
						<li>Rörstrand</li>
						<li>Orrefors</li>
						<li>Arne Jacobsen</li>
						<li>Alvar Aalto</li>
						<li>Le Corbusier</li>
						<li>Iittala</li>
						<li>Fritz Hansen</li>
						<li>Herman Miller</li>
						<li>Louis Poulsen</li>
						<li>Vitra</li>
					</ul>
				</section>

				<section class="product-menu">
					<nav>
						<ul>
							<li><a href="#mobler">Möbler</a></li>
							<li><a href="#dekoration">Dekoration</a></li>
							<li><a href="#belysning">Belysning</a></li>
							<li><a href="#textiler">Textiler</a></li>
							<li><a href="#servering">Servering</a></li>
						</ul>
					</nav>
				</section>

				<section class="produkter">
					<div class="sort">
						<p>SORTERA</p>
					</div>
					<div class="group-1">
						<article class="produkt" id="produkt-1">
							<img src="lib/produktbild1.png" alt="" />
							<div class="brand">
								<p>RÖRSTRAND - SERVIS</p>
								<div class="price">
									<p>1600 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="produkt-2">
							<img src="lib/produktbild2.png" alt="" />
							<div class="brand">
								<p>BORDSSET</p>
								<div class="price">
									<p>1700 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="produkt-3">
							<img src="lib/produktbild3.png" alt="" />
							<div class="brand">
								<p>LISA LARSSON - FÅGLAR</p>
								<div class="price">
									<p>1000 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="produkt-4">
							<img src="lib/produktbild4.png" alt="" />
							<div class="brand">
								<p>FÅTÖLJ</p>
								<div class="price">
									<p>3500 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="">
							<img src="lib/troja.png" alt="" />
							<div class="brand">
								<p>STICKAD TRÖJA</p>
								<div class="price">
									<p>800 SEK</p>
								</div>
							</div>
						</article>
					</div>
					<div class="group-2">
						<article class="produkt" id="produkt-5">
							<img src="lib/produktbild5.png" alt="" />
							<div class="brand">
								<p>BYRÅ</p>
								<div class="price">
									<p>1000 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="produkt-5">
							<img src="lib/produktbild6.png" alt="" />
							<div class="brand">
								<p>MÅLNING</p>
								<div class="price">
									<p>450 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="produkt-6">
							<img src="lib/produktbild7.png" alt="" />
							<div class="brand">
								<p>KOPPAR</p>
								<div class="price">
									<p>400 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="produkt-7">
							<img src="lib/produktbild8.png" alt="" />
							<div class="brand">
								<p>MÄSSINGLAMPA</p>
								<div class="price">
									<p>600 SEK</p>
								</div>
							</div>
						</article>
						<article class="produkt" id="">
							<img src="lib/soffa.png" alt="" />
							<div class="brand">
								<p>EILERSEN - SOFFA</p>
								<div class="price">
									<p>5000 SEK</p>
								</div>
							</div>
						</article>
					</div>

					<div class="visa-mer">
						<button>Visa mer</button>
					</div>
				</section>

				<div class="bottom-text">
					<div class="low-text">
						<p>
							Du är varmt välkommen att besöka den välfyllda butiken på 100 kvadratmeter på <br /> Kungsgatan 92 i Umeå!
							Här finns ett stort utbud av möbler,
							lampor, textilier, kläder, <br /> glas och porslin från alla tider. Kvalitet, design och kuriosa är
							ledorden. Trots att
							butiken <br /> ligger centralt kan den ändå erbjuda marknadens lägsta priser, <br /> särskilt på möbler som
							är upp till 50 procent billigare
							än hos andra handlare.
						</p>
					</div>

					<div class="low-text2">
						<h4>Viktig information</h4>
						<p>
							Utöver tidigare nämnda medel säljer butiken endast begagnade varor. <br /> Det innebär att de har brukats
							av tidigare ägare och således kan ha vissa
							skavanker, <br /> något som det är upp till dig som kund att inspektera före köp. <br /> Det erbjuds inga
							garantier eller bytesrätt på begagnade varor.
						</p>
					</div>
				</div>

				<div class="copyright">
					<p>&copy; PRYL 1900</p>
				</div>




			</div>
		);
	}
}

export default Products;