interface PageTitleProps {
  title: string
}

export default function PageTitle({ title }: PageTitleProps) {
  return (
    <div className="mx-auto max-w-7xl lg:px-8">
      <h1 className="overflow-hidden border-y border-[#A8A8A8] text-center text-[18.5vw] font-bold leading-[1.2] whitespace-nowrap uppercase md:text-[19.5vw] lg:text-[min(calc(20.07vw-13px),244px)] dark:border-white">
        {title}
      </h1>
    </div>
  )
}