import { Typewriter } from "@/components/ui/typewriter"

function Preview() {
  return (
    <div className="w-full h-full md:text-4xl lg:text-5xl sm:text-3xl text-2xl flex flex-row items-start justify-start bg-background font-normal overflow-hidden">
      <p className="whitespace-pre-wrap">
        <span className="text-slate-900 transition-colors duration-300 dark:text-white">{"I`m a "}</span>
        <Typewriter
          text={[
            "Fullstack Developer",
            "Backend Developer",
            "Frontend Developer",
          ]}
          speed={70}
          className="font-bold text-cyan-700 transition-colors duration-300 dark:text-cyan-400"
          waitTime={1500}
          deleteSpeed={40}
          cursorChar={"_"}
        />
      </p>
    </div>
  )
}

export { Preview }
