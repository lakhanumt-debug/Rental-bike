import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { FAQItem } from "../../types";

export default function Accordion({ items }: { items: FAQItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;

        return (
          <div className="accordionItem" key={item.question}>
            <button
              type="button"
              className="accordionButton"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setActiveIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <ChevronDown aria-hidden="true" className={isOpen ? "accordionIcon isOpen" : "accordionIcon"} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`faq-panel-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="accordionPanel"
                >
                  <p>{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}