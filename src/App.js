import "./App.css";
import Main from "./components/normal/Main/Main";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Button from "./components/reactive/Button/Button";
import Section from "./components/normal/Section/Section";

function App() {
	return (
		<>
			<BrowserRouter>
				<nav>
					<Button src="/" buttonText="Main" />
					<Button src="/all-animal" buttonText="All Animals" />
				</nav>
				<Routes>
					<Route path="/" element={<Main />} />
					<Route path="/all-animal" element={<Section />} />
				</Routes>
			</BrowserRouter>
		</>
	);
}

export default App;
