export default function Navbar({ title, links = [] }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">{title}</div>
      <div className="navbar-links">
        {links.map((link, i) => (
          <a
            key={i}
            href={link.href || "#"}
            onClick={(e) => {
              if (link.onClick) {
                e.preventDefault();
                link.onClick(e);
              }
            }}
            className="btn btn-secondary btn-sm"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
