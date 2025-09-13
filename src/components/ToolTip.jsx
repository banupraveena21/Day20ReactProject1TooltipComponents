import React from "react";

const Tooltip = ({ children, text, position = "top" }) => {
  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div className="relative group inline-block">
      {children}
      <div
        className={`
          absolute z-10 w-max max-w-xs px-3 py-2 text-sm text-white 
          bg-gray-800 rounded opacity-0 group-hover:opacity-100 
          pointer-events-none transition-opacity duration-200
          ${positionClasses[position] || positionClasses.top}
        `}
      >
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
