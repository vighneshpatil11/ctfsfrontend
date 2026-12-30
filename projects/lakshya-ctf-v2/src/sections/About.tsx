import Reticle from '../components/Reticle';

const WORDS = 'Lakshya means target. For one contest, every system on the floor is one. You read the signals, take a position and prove it with a flag.';

export default function About() {
  return (
    <section id="about" className="about">
      <p className="eyebrow" data-decrypt>About the event</p>
      <p className="about-lede">
        {WORDS.split(' ').map((w, i) => <span className="lit" key={i}>{w} </span>)}
      </p>

      <div className="about-spread">
        <div className="about-art">
          <Reticle />
          <span className="art-caption">Lakshya / target</span>
        </div>
        <div className="about-copy">
          <article data-reveal>
            <h3>The contest</h3>
            <p>Lakshya CTF is a capture the flag competition. Participants solve security challenges, recover hidden flags and climb a live ranking. The stock market sets the mood: momentum, pressure and the closing bell.</p>
          </article>
          <article data-reveal>
            <h3>The floor managers</h3>
            <p>CyberCell Club is the organiser, based at Pune Institute of Computer Technology. The club builds the challenges and runs the board.</p>
          </article>
          <p className="about-motto" data-reveal>Bulls attack.<br /><span>Bears audit.</span></p>
        </div>
      </div>
    </section>
  );
}
