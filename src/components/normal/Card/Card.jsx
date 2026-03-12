import "./Card.css";

export default function Card({ animal }) {
	return (
		<div className="card">
			<div className="card__image">
				<img src={animal.imageSrc} alt={animal.title} />
			</div>
			<div className="card__content">
				<h2 className="card__title">{animal.title}</h2>
				<p className="card__description">{animal.textAbout}</p>
			</div>
			<div className="card__footer">
				<a
					className="wikiLink"
					href={animal.wikipediaPageSrc}
					target="_blank"
					rel="noopener noreferrer"
				>
					Read more on Wikipedia
				</a>
			</div>
		</div>
	);
}
