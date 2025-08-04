export const TEXT_STYLES = {
  // Paragraph text with responsive sizing
  paragraph: "text-justify px-5 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed tracking-wide",
  
  // Paragraph with responsive padding
  paragraphWithPadding: "text-justify text-sm sm:text-base px-4 md:text-lg px-5 lg:text-xl leading-relaxed tracking-wide",
  
  // Quote/highlighted text
  quote: "text-justify text-base ml-5 mr-5 sm:text-lg pl-4 mb-3 mb-4 pr-3 md:text-lg italic leading-relaxed border-l-4 border-blue-500 ml-3 pl-2",
  
  // Subheading
  subheading: "flex text-xl mx-5 sm:text-2xl md:text-3xl font-extrabold  pt-6 sm:pt-8 pb-2 sm:pb-3 border-b border-blue-600 max-w-max",

  subsubheading: "flex text-lg mx-5 sm:text-xl md:text-xl font-bold text-blue-500 pt-4 sm:pt-6 pb-1 sm:pb-2 max-w-max",
  
  // Bold paragraph text
  boldParagraph: "text-justify text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed font-semibold mt-4 sm:mt-6 px-2 sm:px-4 md:px-0",
  
  // List items
  listItem: "text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed"
};

// Layout and spacing constants
export const LAYOUT_STYLES = {
  // Container classes
  mainContainer: "w-full p-6 font-anton ",
  contentContainer: "max-w-6xl mx-auto rounded-2xl",
  sectionWrapper: "block w-full border rounded-2xl",
  
  // Content area
  contentArea: "relative w-full h-auto space-y-4 pt-6 text-gray-300",
  
  // Responsive image
  responsiveImage: "w-full h-auto px-5",
  
  // Lists
  bulletList: "list-disc list-inside text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed space-y-2 sm:space-y-3 px-4 sm:px-6 md:px-2",

  ListItemWithPadding: "text-justify text-sm sm:text-base px-4 md:text-lg px-5 lg:text-xl leading-relaxed tracking-wide",

  
  // Spacing utilities
  marginTop: "mt-4 sm:mt-6",
  paddingX: "px-2 sm:px-4 md:px-0"
};

// Component-specific styles
export const COMPONENT_STYLES = {
  // Email mockup container
  emailContainer: "border rounded-lg sm:rounded-2xl shadow-md p-2 sm:p-4 md:p-6 mx-2 sm:mx-auto max-w-full sm:max-w-md md:max-w-lg lg:max-w-3xl mt-6 font-sans overflow-hidden",
  
  // Email header
  emailHeader: "border-b border-gray-300 pb-2 sm:pb-4 mb-2 sm:mb-4 text-xs sm:text-sm  space-y-1",
  
  // Email body
  emailBody: "text-xs sm:text-sm md:text-base leading-relaxed",
  
  // Email timestamp
  emailTimestamp: "text-xs text-right mt-4 sm:mt-6",
  
  // SMS/Message container
  messageContainer: "bg-white text-black rounded-lg sm:rounded-2xl shadow-md p-3 sm:p-4 md:p-5 max-w-full sm:max-w-sm md:max-w-md mt-3 sm:mt-4 mx-2 sm:mx-auto font-sans",
  
  // SMS bubble
  messageBubble: "self-end bg-blue-600 text-white rounded-xl sm:rounded-2xl px-3 sm:px-4 md:px-5 py-2 sm:py-3 max-w-full sm:max-w-xs text-xs sm:text-sm hover:bg-blue-700 transition",
  
  // Message timestamp
  messageTimestamp: "text-xs text-gray-600 text-right pr-1 sm:pr-2",
  
  // Code inline
  inlineCode: "text-xs sm:text-sm",
  
  // Links
  link: " hover:text-blue-800 underline transition-colors break-all text-xs sm:text-sm"
};

// Responsive padding patterns
export const PADDING_PATTERNS = {
  small: "px-2",
  medium: "px-4 sm:px-6",
  large: "px-5",
  responsive: "px-2 sm:px-4 md:px-0",
  responsiveWithMargin: "px-2 sm:px-4 md:px-5"
};

// Common spacing patterns
export const SPACING_PATTERNS = {
  sectionGap: "space-y-4",
  listGap: "space-y-2 sm:space-y-3",
  largeListGap: "space-y-3 sm:space-y-4",
  topMargin: "mt-3 sm:mt-4",
  largeTopMargin: "mt-4 sm:mt-6",
  extraLargeTopMargin: "mt-6 sm:mt-8"
};