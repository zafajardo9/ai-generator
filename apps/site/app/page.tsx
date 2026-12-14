const webOrigin = process.env.NEXT_PUBLIC_WEB_ORIGIN
  || (process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : '')

export default function Home() {
  return (
    <main>
      <p className="brand">Forge</p>
      <h1>Prompt in. Campaign out.</h1>
      <p>Generate campaign images, short video, and post copy through the AI connectors you already use.</p>
      <a href={`${webOrigin.replace(/\/$/, '')}/auth/sign-in`}>Open Forge</a>
    </main>
  )
}
