import Schedule from './schedule';

const showRooms = false;

export default function Home() {
  return (
    <main>
      <header><strong><span>CE</span> Campus Events</strong><small>Vehari Campus</small></header>
      <section className="hero">
        <div className="intro">
          <b>COMSATS University Islamabad</b>
          <h1>Campus week<span>.</span></h1>
          <p>15–19 March 2027 &nbsp; / &nbsp; Vehari, Pakistan</p>
        </div>
        <svg viewBox="0 0 410 240" aria-hidden="true">
          <circle cx="282" cy="110" r="81" fill="#ffcd72"/>
          <path fill="#4671ee" d="M0 240V144l112-48v144M290 240V92l120 50v98"/>
          <path fill="#94baff" d="M90 240V74l107-49 106 49v166"/>
          <path fill="#e5eeff" d="M108 240V84h177v156"/>
          <path fill="#112c61" d="M165 240v-62a32 32 0 0 1 64 0v62"/>
          {[0,1,2,3,4].map(i=><rect key={i} x={124+32*i} y="100" width="17" height="27" fill="#2759ce"/>)}
          {[21,54,125,251,323,356].map(x=><rect key={x} x={x} y="157" width="17" height="57" fill="#153b89"/>)}
          <path d="M0 233h410" stroke="#70ead7" strokeWidth="14"/>
          <circle cx="197" cy="62" r="13" fill="white"/>
          <path stroke="#153b89" strokeWidth="3" fill="none" d="M197 53v10l7 3"/>
        </svg>
      </section>
      <Schedule showRooms={showRooms}/>
      <footer>Classroom demo • Sample events and venues • All times in Pakistan Standard Time</footer>
    </main>
  );
}
