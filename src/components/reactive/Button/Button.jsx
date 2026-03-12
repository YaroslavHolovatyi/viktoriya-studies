import "./Button.css";
import { Link } from "react-router-dom";

export default function Button({ src, buttonText }) {
	return (
		<Link className="button" to={src}>
			{buttonText}
		</Link>
	);
}
