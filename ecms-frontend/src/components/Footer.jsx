export default function Footer() {
  return (
    <footer
      style={{
        padding: "1rem",
        borderTop: "1px solid #ddd",
        marginTop: "2rem",
        textAlign: "center",
        fontSize: "0.9rem"
      }}
    >
      © {new Date().getFullYear()} ARITED – E-CMS – Nuit de l'Info
    </footer>
  );
}
