import '../styles/globals.css'
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>BeedroidX — Community Manager</title>
        <meta name="description" content="BeedroidX — Community Manager at Creditlink. Building & growing Web3 communities." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
