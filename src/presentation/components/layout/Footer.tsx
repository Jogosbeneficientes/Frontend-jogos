export function Footer() {
  return (
    <footer className="campaign-footer">
      <div>
        <img src="/images/casa-sao-domingos-savio.png" alt="" />
        <span>
          <b>Casa São Domingos Sávio</b>
          <small>Solidariedade que transforma vidas.</small>
        </span>
      </div>
      <span>© {new Date().getFullYear()} • Jogos Beneficentes</span>
    </footer>
  );
}
