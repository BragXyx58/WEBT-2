type HeaderProps = {
  imgUrl: string;
};

function Header({ imgUrl }: HeaderProps) {
  return (
    <header className="header">
      <img src={imgUrl} alt="Header Banner" className="header-img" />
    </header>
  );
}

export default Header;
