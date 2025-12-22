import Link from "next/link"

export const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-black text-slate-100 text-base-content p-10 flex flex-col md:flex-row gap-5 justify-between border-t mt-7">
  <nav className="flex flex-col w-50" >
    <h6 className="footer-title text-xl">Services</h6>
    <p>
      Direitos reservados para Fabio do Monte ©
    </p>
  </nav>
  <nav className="flex flex-col" >
    <h6 className="footer-title text-xl">Páginas</h6>
    <Link href={'/'} className="hover:text-emerald-500 transition"  >Página Inicial</Link>
    <Link href={'/seek-experts'} className="hover:text-emerald-500 transition"  >Buscar Profissionais</Link>
    <Link href={'/chat'} className="hover:text-emerald-500 transition"  >Chat</Link>
  </nav>
  <nav className="flex flex-col" >
    <h6 className="footer-title text-xl">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
</footer>
    )
}