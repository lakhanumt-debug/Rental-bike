import { motion } from "framer-motion";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
}) {
  return (
    <section className="pageHero" aria-labelledby="page-title">
      <img className="pageHeroImage" src={image} alt="" loading="eager" />
      <div className="pageHeroShade" />
      <div className="container pageHeroContent">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow eyebrowLight">{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p>{text}</p>
        </motion.div>
      </div>
    </section>
  );
}