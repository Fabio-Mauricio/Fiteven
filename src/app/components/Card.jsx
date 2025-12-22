export const Card = ({title, desc,icon }) => {
    return (
        <div className="relative flex flex-col my-6 
            shadow-lg
            rounded-xl          
            p-6
            backdrop-blur-md     
            border border-white/20
            mt-4
            md:mt-1 "
            >
  
  <div className="flex items-center mb-4 text-white">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-6 w-6 text-slate-600">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
    <h5 className="ml-3 text-xl font-semibold">
      {title}
    </h5>
  </div>
  <p className="block leading-normal font-light mb-4">
    Because it&apos;s about motivating the doers. Because I&apos;m here to follow my dreams and inspire others.
  </p>
</div>
    )
}