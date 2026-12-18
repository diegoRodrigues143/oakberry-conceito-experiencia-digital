// Abertura: o wordmark se enche de açaí e uma serra levanta revelando o site.
// Só CSS: aparece uma vez por sessão (o script no <head> marca html.ja-abriu) e nunca com movimento reduzido.

export const SCRIPT_ABERTURA = `try{if(sessionStorage.getItem('oak-abertura'))document.documentElement.classList.add('ja-abriu');else sessionStorage.setItem('oak-abertura','1')}catch(e){}`;

export function Abertura() {
  return (
    <div className="abertura" aria-hidden>
      <svg viewBox="0 0 640 140" className="w-[min(82vw,46rem)]">
        <defs>
          <clipPath id="letras-abertura">
            <text x="320" y="108" textAnchor="middle" fontSize="124" fontWeight="900" style={{ fontFamily: "var(--fonte-slab)" }}>OAKBERRY</text>
          </clipPath>
        </defs>
        <text x="320" y="108" textAnchor="middle" fontSize="124" fontWeight="900" fill="none" stroke="#6B3A86" strokeWidth="1.5" style={{ fontFamily: "var(--fonte-slab)" }}>OAKBERRY</text>
        <g clipPath="url(#letras-abertura)">
          <g className="abertura-liquido">
            <g className="abertura-onda">
              <path d="M0 18 Q40 0 80 18 T160 18 T240 18 T320 18 T400 18 T480 18 T560 18 T640 18 T720 18 T800 18 T880 18 T960 18 T1040 18 T1120 18 T1200 18 T1280 18 V200 H0Z" fill="#F5EEE0" />
            </g>
          </g>
        </g>
      </svg>
      <p className="abertura-legenda rotulo mt-6 text-lilas">Conceito independente · não oficial</p>
    </div>
  );
}
