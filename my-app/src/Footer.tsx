type FooterProps = {
  imgUrl: string;
};

function Footer({ imgUrl }: FooterProps) {
  return (
    <footer className="footer">
      <img src={imgUrl} alt="Footer Banner" className="footer-img" />
    </footer>
  );
}

export default Footer;
