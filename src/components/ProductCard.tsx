import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, ArrowUpRight, Camera } from "lucide-react";
import { Product, formatPrice } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [swatchIndex, setSwatchIndex] = useState(0);
  const { addSelection, openARStudio } = useAtelier();
  const activeSwatch = product.swatches[swatchIndex] ?? product.swatches[0];
  const price = product.price + (activeSwatch.priceDelta ?? 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      whileHover={{ y: -3 }}
      className="group flex flex-col overflow-hidden rounded-[22px] border border-[#1C1917]/10 bg-white/75 transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Visual Frame */}
      <div className="relative overflow-hidden bg-[#ECE8E1] aspect-[4/3]">
        <Link to={`/urun/${product.slug}`} className="block h-full w-full">
          <img
            src={activeSwatch.image}
            alt={`${product.name} — ${activeSwatch.name}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-2">
          {product.badge && (
            <span className="rounded-full bg-[#F6F4F0]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1C1917] backdrop-blur-md">
              {product.badge}
            </span>
          )}
          {product.inStock && (
            <span className="rounded-full bg-[#3F4A3C]/90 px-2.5 py-1 text-[10px] font-medium text-[#F6F4F0] backdrop-blur-md">
              Stokta
            </span>
          )}
        </div>

        {/* Quick AR Room Preview Button */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          type="button"
          onClick={() => openARStudio(product.id, swatchIndex)}
          title="Kamerayla Odamda Gör (3D AR)"
          aria-label={`${product.name} kamerayla odamda gör`}
          className="absolute right-3.5 top-3.5 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#1C1917]/75 px-3 text-[11px] font-medium text-[#F6F4F0] backdrop-blur-md transition hover:bg-[#9A6B4C] cursor-pointer"
        >
          <Camera className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Odamda Gör</span>
        </motion.button>

        {/* Quick Add Button */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          type="button"
          onClick={() =>
            addSelection({
              productId: product.id,
              slug: product.slug,
              name: product.name,
              swatchName: activeSwatch.name,
              image: activeSwatch.image,
              price,
              dimensions: `${product.dimensions.width}×${product.dimensions.depth}×${product.dimensions.height} cm`,
            })
          }
          aria-label={`${product.name} seçkiye ekle`}
          className="absolute bottom-3.5 right-3.5 inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1C1917]/90 px-4 text-xs font-medium text-[#F6F4F0] opacity-100 sm:opacity-0 sm:translate-y-2 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[#9A6B4C] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Seçkiye Ekle</span>
        </motion.button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#78716C]">
              {product.categoryLabel}
            </p>
            <span className="text-[11px] text-[#78716C]">
              {product.dimensions.width}×{product.dimensions.depth} cm
            </span>
          </div>

          <Link
            to={`/urun/${product.slug}`}
            className="mt-1.5 flex items-center justify-between gap-2 group/title"
          >
            <h3 className="font-editorial text-2xl font-medium leading-snug text-[#1C1917] group-hover/title:text-[#9A6B4C] transition-colors">
              {product.name}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78716C] transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5" />
          </Link>
          <p className="mt-1 text-xs leading-relaxed text-[#57534E] line-clamp-2">
            {product.subtitle}
          </p>
        </div>

        {/* Swatches & Price Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-[#1C1917]/8 pt-4">
          <div className="flex items-center gap-1.5" aria-label="Doku seçenekleri">
            {product.swatches.map((sw, idx) => (
              <button
                key={sw.id}
                type="button"
                title={sw.name}
                aria-label={`${product.name} — ${sw.name}`}
                aria-pressed={idx === swatchIndex}
                onClick={() => setSwatchIndex(idx)}
                className={`h-5 w-5 rounded-full border transition cursor-pointer ${
                  idx === swatchIndex
                    ? "scale-110 border-[#1C1917] ring-2 ring-[#9A6B4C]/40 ring-offset-1"
                    : "border-[#1C1917]/20 hover:scale-105"
                }`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
            <span className="ml-1.5 hidden text-[11px] text-[#78716C] sm:inline">
              {activeSwatch.name}
            </span>
          </div>

          <span className="text-sm font-semibold text-[#1C1917]">{formatPrice(price)}</span>
        </div>
      </div>
    </motion.article>
  );
}
