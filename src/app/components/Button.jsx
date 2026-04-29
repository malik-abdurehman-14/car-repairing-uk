"use client";

import { useRouter } from "next/navigation";

function Button({
  text,
  icon: Icon,
  onClick,
  link,
  bg = "bg-[#3caffb]",
  textColor = "text-white",
  hoverBg = "bg-black",
  hoverTextColor = "text-white",
  borderColor = "",
  padding = "py-2 px-4",
  textSize = "text-sm",
  rounded = "rounded-md",
  width = "w-auto",
  extraClasses = "",
}) {
  const router = useRouter();

  const handleClick = () => {
    if (link) {
      router.push(link); // ✅ Next.js navigation
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`group relative overflow-hidden flex ${width} items-center justify-center gap-2 border ${bg} ${borderColor} ${textColor} ${textSize} ${padding} ${rounded} ${extraClasses}`}
    >
      <span
        className={`absolute left-0 top-0 h-full w-0 ${hoverBg} transition-all duration-500 ease-out group-hover:w-full`}
      />

      <span
        className={`relative z-10 flex items-center gap-2 heading-autofiix transition-colors duration-300 ${hoverTextColor}`}
      >
        {text}
        {Icon && <Icon size={20} />}
      </span>
    </button>
  );
}

export default Button;
