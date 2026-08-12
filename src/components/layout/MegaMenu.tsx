import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { CategoryItem } from "../../types";
import Button from "../ui/Button";

export default function MegaMenu({
  categories,
  basePath,
  introTitle,
  introText,
  ctaLabel,
}: {
  categories: CategoryItem[];
  basePath: string;
  introTitle: string;
  introText: string;
  ctaLabel: string;
}) {
  return (
    <motion.div
      className="megaMenu"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.24 }}
    >
      <div className="megaIntro">
        <span>Premium Fleet</span>
        <strong>{introTitle}</strong>
        <p>{introText}</p>
        <Button to={basePath} size="sm" variant="secondary">
          {ctaLabel}
        </Button>
      </div>
      <div className="megaGrid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link key={category.slug} to={`${basePath}?category=${category.slug}`} className="megaLink">
              <Icon aria-hidden="true" />
              <span>
                <strong>{category.name}</strong>
                <small>{category.description}</small>
              </span>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
