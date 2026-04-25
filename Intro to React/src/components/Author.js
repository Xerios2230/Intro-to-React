    function Author({ name, bio }) {
  return (
    <div className="author">
      <h3>Автор: {name}</h3>
      <p>{bio}</p>
    </div>
  );
}

export default Author;