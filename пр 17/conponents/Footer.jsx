
function Footer({ copyrightText = "© 2024 Все права защищены" }) {
  return (
    <footer style={{ backgroundColor: '#333', color: 'white', padding: '10px', textAlign: 'center', marginTop: '20px' }}>
      <p>{copyrightText}</p>
    </footer>
  );
}

export default Footer;