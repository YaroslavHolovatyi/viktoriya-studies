import animals from "../../../animalsDB";
import Card from "../Card/Card";
import "./Section.css";

export default function Section() {
	return (
		<section className="section">
			<div className="section__title">
				<h2 className="section__title-text">All Animals</h2>
			</div>
			<div className="section__content">
				{animals.map((animal) => (
					<Card key={animal.index} animal={animal} />
				))}
			</div>
		</section>
	);
}
