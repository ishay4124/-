import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/components/ui/utils";

export const DynamicNavigation = ({
  links,
  backgroundColor,
  textColor,
  highlightColor,
  className,
  showLabelsOnMobile = false,
  activeLink,
  enableRipple = true,
}) => {
  const navRef = useRef(null);
  const highlightRef = useRef(null);
  const [activeId, setActiveId] = useState(activeLink || (links.length > 0 ? links[0].id : null));

  useEffect(() => {
    if (activeLink) {
        setActiveId(activeLink);
    }
  }, [activeLink])

  const defaultThemeStyles = {
    bg: backgroundColor || "bg-white/60",
    border: "border border-gray-200",
    text: textColor || "text-gray-700",
    highlight: highlightColor || "bg-red-100",
  };

  const updateHighlightPosition = (id) => {
    if (!navRef.current || !highlightRef.current) return;
    const linkElement = navRef.current.querySelector(`#nav-item-${id || activeId}`);
    if (!linkElement) return;

    const { left, width } = linkElement.getBoundingClientRect();
    const navRect = navRef.current.getBoundingClientRect();

    highlightRef.current.style.transform = `translateX(${left - navRect.left}px)`;
    highlightRef.current.style.width = `${width}px`;
  };

  const createRipple = (event) => {
    if (!enableRipple) return;
    const button = event.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - diameter / 2}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - diameter / 2}px`;
    circle.classList.add("absolute", "bg-red-300", "rounded-full", "pointer-events-none", "opacity-50", "animate-ripple");
    
    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();
    
    button.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };

  const handleLinkClick = (id, event) => {
    if (enableRipple) createRipple(event);
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    updateHighlightPosition(activeId);
    const handleResize = () => updateHighlightPosition(activeId);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeId, links]);

  return (
    <nav ref={navRef} className={cn(`relative rounded-full backdrop-blur-lg shadow-lg transition-all duration-300 px-2 py-1`, defaultThemeStyles.bg, defaultThemeStyles.border, className)} style={{ backgroundColor: backgroundColor, color: textColor }}>
      <div ref={highlightRef} className={cn(`absolute top-0 left-0 h-full rounded-full transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] z-0`, defaultThemeStyles.highlight)} style={{ backgroundColor: highlightColor }} />
      <ul className="flex justify-between items-center gap-2 relative z-10">
        {links.map((link) => (
          <li key={link.id} className="flex-shrink-0 rounded-full" id={`nav-item-${link.id}`}>
            <a href={`#${link.id}`} className={cn(`flex gap-1 items-center justify-center h-8 md:h-8 text-xs md:text-sm rounded-full font-medium transition-all duration-300 hover:scale-105 relative overflow-hidden px-4 py-2 whitespace-nowrap`, defaultThemeStyles.text, activeId === link.id && "font-semibold text-red-700")} onClick={(e) => { e.preventDefault(); handleLinkClick(link.id, e); }}>
              {link.icon && <span className="text-current text-xs">{link.icon}</span>}
              <span className={cn(showLabelsOnMobile ? "flex" : "block")}>{link.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <style dangerouslySetInnerHTML={{ __html: `@keyframes ripple { to { transform: scale(4); opacity: 0; } } .animate-ripple { animation: ripple 0.6s linear; }` }} />
    </nav>
  );
};
export default DynamicNavigation;