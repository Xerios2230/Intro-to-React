import Header from "./components/Header";
import Article from "./components/Article";
import Author from "./components/Author";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Header title="Мій блог" />

      <Article
        title="Що таке React?"
        text="React — це бібліотека для створення інтерфейсів..."
        image="https://via.placeholder.com/600"
        link="https://react.dev"
      />

      <Author
        name="Іван Петренко"
        bio="Фронтенд-розробник"
      />
    </div>
  );
}

export default App;