import { redirect } from 'next/navigation';
import { cfg } from '@/lib/config';
import { getSession } from '@/lib/session';
import { Emoji } from '@/components/Emoji';
import { CopyConnect } from '@/components/CopyConnect';
import { getOnline } from '@/lib/online';

export const dynamic = 'force-dynamic';

const ERRORS: Record<string, string> = {
  denied: 'Prisijungimas atšauktas.',
  state: 'Sesija pasibaigė. Bandyk dar kartą.',
  discord: 'Discord atmetė prisijungimą (patikrink DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET ir SITE_URL).',
  db: 'Nepavyko pasiekti duomenų bazės (patikrink DB_HOST, DB_USER, DB_PASSWORD, DB_NAME).',
  session: 'Nepavyko sukurti sesijos (SESSION_SECRET turi būti bent 16 simbolių).',
};

export default async function Home({ searchParams }: { searchParams: { error?: string } }) {
  const s = await getSession().catch(() => null);
  if (s && !searchParams.error) redirect('/panel');
  const err = searchParams.error ? ERRORS[searchParams.error] : null;

  const online = await getOnline();
  const connect = cfg.fivemConnect;

  return (
    <>
      <section className="sx-hero">
        <div className="container sx-in">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sx-logo" src="/logo.png" alt={cfg.serverName} />
          <span className="sx-pill">{online
            ? <><span className="dot" /> Dabar žaidžia <b>{online.players}{online.max > 0 ? ` / ${online.max}` : ''}</b></>
            : 'Serveris šiuo metu nepasiekiamas'}</span>
          <h1>Nauja istorija.<br /><em>Tavo taisyklėmis.</em></h1>
          <p>StoryX – lietuviškas FiveM roleplay miestas. Kurk veikėją žaidime, o garažą ir pirkinius tvarkyk čia.</p>
          {err && <div className="alert bad">{err}</div>}
          <div className="sx-cta">
            {connect && <a className="btn btn-primary btn-lg wide" href={`fivem://connect/${connect}`}>▷ Žaisti dabar</a>}
            <a className="btn btn-ghost btn-lg" href="/api/auth/login">Mano paskyra</a>
            <a className="btn btn-ghost btn-lg" href={cfg.invite} target="_blank" rel="noreferrer">Discord</a>
          </div>
          {connect && <CopyConnect address={connect} />}
          <a className="newbie" href="#pradeti">Pirmas kartas mieste? ↓</a>
        </div>
      </section>

      <section className="container section" id="pradeti">
        <h2 className="h2 sx-title">Trys žingsniai į miestą</h2>
        <ol className="sx-road">
          <li className="card"><i>01</i><div><h3>Įsijunk Discord</h3><p>Paskyra susiejama, kai jungiesi į serverį.</p></div></li>
          <li className="card"><i>02</i><div><h3>Įeik į miestą</h3><p>Susikurk veikėją ir pradėk savo istoriją.</p></div></li>
          <li className="card"><i>03</i><div><h3>Atidaryk panelę</h3><p>Prisijunk su Discord ir matyk viską vienoje vietoje.</p></div></li>
        </ol>
      </section>

      <section className="container section">
        <h2 className="h2 sx-title">Ką rasi panelėje</h2>
        <div className="sx-feats">
          <div className="card"><Emoji name="team" size={44} /><div><h3>Veikėjai</h3><p>Darbas, pinigai, licencijos ir žaidimo laikas.</p></div></div>
          <div className="card"><Emoji name="import" size={44} /><div><h3>Garažas</h3><p>Tavo automobiliai, numeriai ir jų būklė.</p></div></div>
          <div className="card"><Emoji name="ticket" size={44} /><div><h3>Parduotuvė</h3><p>Prekės už kreditus tiesiai į žaidimą.</p></div></div>
          <div className="card"><Emoji name="vip" size={44} /><div><h3>VIP</h3><p>Planai ir klubas VIP nariams.</p></div></div>
        </div>
      </section>
    </>
  );
}
