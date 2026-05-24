
function Header({ title = "Мой первый React-проект" }) {
  return (
    <header style={{ backgroundColor: '#f0f0f0', padding: '20px', textAlign: 'center' }}>
      <h1>{title}</h1>
    </header>
  );
}

export default Header;