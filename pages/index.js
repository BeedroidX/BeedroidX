
import Head from 'next/head'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <>
      <Head>
        <title>BeedroidX — Web3 Community Manager</title>
        <meta name="description" content="BeedroidX — Community Manager at Creditlink. I build & grow Web3 communities that stick." />
      </Head>

      <div className="min-h-screen bg-black text-white antialiased overflow-hidden">
        <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#05000a] via-[#08021a] to-[#03000a]"></div>

        <header className="pt-8 pb-6 container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden shadow-[0_0_30px_rgba(130,87,255,0.45)]">
              <img src="/images/BeedroidX.jpg" alt="BeedroidX logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">BeedroidX</h1>
              <p className="text-sm text-[#d1c4ff] opacity-90">Community Manager • Web3 • Crypto</p>
            </div>
          </div>
          <nav className="flex items-center gap-3">
            <a href="mailto:beedroidx1@gmail.com" className="px-3 py-1 rounded-md bg-gradient-to-r from-purple-600 to-pink-500 text-sm font-medium shadow-sm hover:scale-105 transition-transform">Email</a>
            <a href="https://x.com/BeedroidX" target="_blank" rel="noreferrer" className="text-sm px-3 py-1 rounded-md border border-neutral-800 hover:border-purple-500 transition-colors">X</a>
            <a href="https://t.me/Beeboyx11_Creditlink" target="_blank" rel="noreferrer" className="text-sm px-3 py-1 rounded-md border border-neutral-800 hover:border-purple-500 transition-colors">Telegram</a>
          </nav>
        </header>

        <main className="container mx-auto px-6 py-10">
          <section className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#8A2BE2] to-[#FF00C8] text-black font-semibold">Community Manager</span>
                <span className="px-2 py-1 rounded-full bg-neutral-900/60 border border-neutral-800 text-xs">Creditlink</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400">I build & grow Web3 communities that stick</h2>

              <p className="text-lg text-[#cfc3ff] max-w-xl">I’m BeedroidX — I run community engagement for Creditlink, craft growth strategies, and create spaces where users feel heard and empowered. I blend social strategy with data-first moderation to scale healthy, active communities.</p>

              <div className="flex gap-4">
                <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#6B21A8] to-[#DB2777] text-sm font-semibold shadow-[0_10px_30px_rgba(139,92,246,0.25)] hover:scale-[1.02] transition-transform">Contact</a>
                <a href="#experience" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neutral-800 text-sm font-medium hover:border-purple-400 transition-colors">Experience</a>
              </div>
            </motion.div>

            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9 }} className="flex justify-center md:justify-end">
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-2xl shadow-[0_30px_80px_rgba(99,102,241,0.12)] border border-neutral-800 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 blur-[30px] bg-gradient-to-r from-[#FF00C8] via-[#8A2BE2] to-[#00F5FF] opacity-20"></div>
                <img src="/images/BeedroidX.jpg" alt="BeedroidX" className="w-3/4 h-3/4 object-contain z-10 drop-shadow-[0_10px_30px_rgba(140,80,255,0.6)]" />
              </div>
            </motion.div>
          </section>

          <section id="about" className="mt-20">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-3xl font-bold mb-4">About</h3>
              <p className="text-lg text-[#cdc0ff]">I’m BeedroidX, a passionate Web3 community manager dedicated to building meaningful connections and driving engagement in blockchain ecosystems. With hands-on experience managing Creditlink’s community, I specialize in fostering growth, building trust, and creating engaging spaces for users. My goal is to make blockchain communities stronger, more connected, and ready for the future.</p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {['Community Management','Blockchain','DeFi','Web3 Growth','Social Strategy','Engagement'].map((s)=> (
                  <span key={s} className="px-3 py-1 rounded-full bg-neutral-900/40 border border-neutral-800 text-sm">{s}</span>
                ))}
              </div>
            </div>
          </section>

          <section id="experience" className="mt-20">
            <h3 className="text-3xl font-bold mb-8 text-center">Experience</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <motion.div whileHover={{ y: -6 }} className="bg-[#07030b] border border-neutral-800 rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-md bg-gradient-to-br from-[#6B21A8] to-[#DB2777] flex items-center justify-center font-bold">C</div>
                  <div>
                    <div className="font-semibold">Creditlink</div>
                    <div className="text-sm text-[#bfb3ff]">Community Manager</div>
                  </div>
                </div>
                <p className="mt-4 text-[#cfc3ff]">Leading community engagement and growth strategies, ensuring strong user participation and trust in the Creditlink ecosystem.</p>
                <div className="mt-4 flex gap-2">
                  <a href="https://x.com/Creditlink" className="text-sm px-3 py-1 rounded-md border border-neutral-800 hover:border-purple-400">X</a>
                  <a href="https://t.me/Beeboyx11_Creditlink" className="text-sm px-3 py-1 rounded-md border border-neutral-800 hover:border-purple-400">Telegram</a>
                </div>
              </motion.div>

              <motion.div whileHover={{ y: -6 }} className="bg-[#07030b] border border-neutral-800 rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-md bg-gradient-to-br from-[#00f5ff] to-[#7c3aed] flex items-center justify-center font-bold">P</div>
                  <div>
                    <div className="font-semibold">Past Projects</div>
                    <div className="text-sm text-[#bfb3ff]">Community & Content</div>
                  </div>
                </div>
                <p className="mt-4 text-[#cfc3ff]">Worked on community initiatives, content strategy, and event activations to drive retention and growth.</p>
              </motion.div>
            </div>
          </section>

          <section id="contact" className="mt-20 mb-20">
            <h3 className="text-3xl font-bold mb-6 text-center">Get in touch</h3>
            <div className="max-w-2xl mx-auto bg-[#07030b] border border-neutral-800 rounded-xl p-6">
              <form onSubmit={(e)=>{e.preventDefault(); alert('This is a demo form — hookup an endpoint to send emails.')}} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required placeholder="Your name" className="p-3 rounded-md bg-transparent border border-neutral-800" />
                  <input required type="email" placeholder="Your email" className="p-3 rounded-md bg-transparent border border-neutral-800" />
                </div>
                <input placeholder="Subject" className="p-3 rounded-md bg-transparent border border-neutral-800 w-full" />
                <textarea placeholder="Message" rows={5} className="p-3 rounded-md bg-transparent border border-neutral-800 w-full" />
                <div className="flex gap-3">
                  <button type="submit" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#8A2BE2] to-[#FF00C8] font-semibold">Send message</button>
                  <a href="mailto:beedroidx1@gmail.com" className="px-4 py-2 rounded-md border border-neutral-800">Email me</a>
                </div>
              </form>
            </div>
          </section>
        </main>

        <footer className="py-6 border-t border-neutral-900 bg-transparent">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <p className="text-sm text-[#bfb3ff]">© {new Date().getFullYear()} BeedroidX — Building the future of Web3 communities.</p>
            <div className="flex gap-3">
              <a href="https://x.com/BeedroidX" target="_blank" rel="noreferrer" className="text-sm">X</a>
              <a href="https://t.me/Beeboyx11_Creditlink" target="_blank" rel="noreferrer" className="text-sm">Telegram</a>
              <a href="mailto:beedroidx1@gmail.com" className="text-sm">Email</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
