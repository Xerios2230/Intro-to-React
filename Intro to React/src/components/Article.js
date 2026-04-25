function Article({ title, text, image, link }) {
  return (
    <div className="article">
      <h2>{title}</h2>
      <img src={image} alt="article" />
      <p>{text}</p>
      <a href={link}>Читати більше</a>
    </div>
  );
}

export default Article;