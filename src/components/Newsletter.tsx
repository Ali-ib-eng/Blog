import { useState, type FormEvent } from 'react'

interface NewsletterProps {
  label: string
  title: string
  description: string
}

export default function Newsletter({ label, title, description }: NewsletterProps) {
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setIsSubscribed(true)
  }

  return (
    <section className="md:text-center">
      <p className="text-center font-semibold text-[#7F56D9]">{label}</p>
      <h2 className="mt-2.5 text-5xl leading-[60px] font-semibold">{title}</h2>
      <p className="mt-6 text-xl leading-[30px] text-[#667085] md:mx-auto md:max-w-[700px] dark:text-[#C0C5D0]">{description}</p>

      <form onSubmit={handleSubmit} className="mt-10 md:mx-auto md:max-w-[494px] md:text-left">
        <div className="flex flex-col items-start gap-3 md:flex-row md:gap-4">
          <input
            type="email"
            required
            aria-label="Email"
            placeholder="Enter your email"
            className="h-12 w-full rounded-lg border border-[#D0D5DD] bg-white px-4 text-[#1A1A1A] md:flex-1"
          />
          <button type="submit" className="h-12 cursor-pointer rounded-lg bg-[#7F56D9] px-5 font-semibold text-white">
            Subscribe
          </button>
        </div>

        <p className="mt-3 text-sm text-[#667085] md:mt-2 dark:text-[#C0C5D0]">
          {isSubscribed ? (
            'Thank you for subscribing!'
          ) : (
            <>
              We care about your data in our{' '}
              <a href="#" className="underline">
                privacy policy
              </a>
            </>
          )}
        </p>
      </form>
    </section>
  )
}