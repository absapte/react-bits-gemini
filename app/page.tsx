import BlurText from "@/components/BlurText"
import MagnetLines from "@/components/MagnetLines"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-12 bg-black text-white p-10">
      <h1 className="text-4xl font-bold">
        <BlurText text="Welcome to React Bits ✨" />
      </h1>
      <MagnetLines lines={8} className="w-80" />
    </main>
  )
}
