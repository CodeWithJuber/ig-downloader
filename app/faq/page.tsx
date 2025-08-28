export default function FAQ() {
  return (
    <main className='container'>
      <section className='card'>
        <h2 className='section-title'>FAQ</h2>
        <div className='grid'>
          <div>
            <h3>Is this free?</h3>
            <p>Yes. The site is free to use.</p>
          </div>
          <div>
            <h3>Why does some content fail?</h3>
            <p>
              Private posts or region blocks may prevent retrieving the direct
              video URL. Public Reels/Posts work best.
            </p>
          </div>
          <div>
            <h3>Is this legal?</h3>
            <p>
              Only download content you own or have permission to use. Respect
              Instagram’s terms and applicable laws.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
