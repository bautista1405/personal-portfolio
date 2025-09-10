import Link from 'next/link';

export default function Page() {
  return (
    <section>
      <h1 className="font-medium text-2xl mb-2 tracking-tighter">
        hey! I'm Bauti
      </h1>
      <div className="prose prose-neutral dark:prose-invert">
        <ul>
          <li>I'm a tech enthusiast 🤖</li>
          <li>
            I'm a perpetual learner. I aim to learn at least one new thing daily
            🤓
          </li>
          <li>I enjoy lifting weights and martial arts 💪</li>
          <li>I love crime and sci-fi books and movies 📚🎥</li>
        </ul>
      </div>
      <p className="prose prose-neutral dark:prose-invert">
        Full Stack developer with +3 YoE. Work with technologies like TypeScript, AWS, SQL,
        Kubernetes, Docker, among other tools, implementing them in ed-tech and health-tech industries. For some cool little projects, mostly
        involving AI, sometimes I use Python.
        <br />
        <br />
        Interested in functional programming, low-level tech and VR.
        Feel free to check my{' '}
        <Link href="/blog">blog</Link>.
        <br />
        <br />
        You can contact me at{' '}
        <a href="mailto:aramendia30@gmail.com">
          <b>aramendia30@gmail.com</b>
        </a>
      </p>
    </section>
  );
}
