// Reusable collapsible section header component
export default function SectionHeader({
  setScore, 
  setAnswers, 
  setSubmitted, 
  setOpen, 
  open,
  SECTION_ID, 
  title, 
  iconSrc, 
  iconAlt = "Section icon" 
}) {
  const isOpen = () => open() === SECTION_ID;
  
  const handleToggle = () => {
    const wasOpen = isOpen();
    
    // Toggle the section open/closed
    setOpen(wasOpen ? null : SECTION_ID);
    
    // Reset quiz state when closing (if it was previously open)
    if (wasOpen) {
      setSubmitted(false);
      setAnswers({});
      setScore(0);
    }
  };

  return (
    <div
      class="grid grid-cols-[60px_1fr_40px] 
               sm:grid-cols-[120px_1fr_45px] 
               md:grid-cols-[150px_1fr_50px] items-center w-full py-3
               sm:py-4 
               md:py-5 text-left font-medium cursor-pointer gap-2 sm:gap-3 md:gap-0"
      onClick={handleToggle}
    >
      <img
        class="w-16 h-12 sm:w-28 sm:h-20 md:w-40 md:h-25 object-contain"
        src={iconSrc}
        alt={iconAlt}
      />
      <p class="text-lg sm:text-xl md:text-2xl truncate">{title}</p>
      <svg
        stroke-width="1.5"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        color="currentColor"
        class={`h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 transition-transform ${isOpen() ? "rotate-180" : ""}`}
      >
        <path
          d="M6 9L12 15L18 9"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
}
