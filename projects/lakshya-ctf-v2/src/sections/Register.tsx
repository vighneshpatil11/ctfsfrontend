import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Candles from '../components/Candles';
import Split from '../components/Split';
import { REGISTRATION_URL } from '../content';

export default function Register() {
  const [note, setNote] = useState(false);
  return (
    <section id="register" className="register">
      <Candles seed={53} className="register-candles" intro={false} />
      <div className="versus versus-bull" aria-hidden="true"><p className="versus-row">{'Bulls attack / '.repeat(5)}</p></div>
      <div className="register-copy">
        <p className="eyebrow" data-decrypt>Registration</p>
        <h2><Split text="Take your" /><Split text="position." className="green" /></h2>
        {REGISTRATION_URL ? (
          <a className="order" href={REGISTRATION_URL} target="_blank" rel="noreferrer">
            <span><small>Lakshya CTF</small>Register now</span><ArrowUpRight size={30} />
          </a>
        ) : (
          <button className="order" onClick={() => setNote(true)}>
            <span><small>Lakshya CTF</small>Register now</span><ArrowUpRight size={30} />
          </button>
        )}
        <p className="register-note" role="status">{note ? 'Registration is not open yet. Watch CyberCell Club channels for the link.' : ''}</p>
      </div>
      <div className="versus versus-bear" aria-hidden="true"><p className="versus-row">{'Bears audit / '.repeat(5)}</p></div>
    </section>
  );
}
