const stack = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Web3']

export default function TechStack() {
  return (
    <section>
      <h2>Stack</h2>
      <div>{stack.map(item => <span key={item}>{item}</span>)}</div>
    </section>
  )
}
