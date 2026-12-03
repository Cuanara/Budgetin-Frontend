import { useEffect, useState } from "react";

/**
 * Menentukan section mana yang sedang aktif berdasarkan posisi scroll.
 * sectionIds[0] dianggap default (aktif saat di paling atas halaman).
 */
export const useActiveSection = (sectionIds: string[], offset = 120) => {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const update = () => {
      let current = sectionIds[0] ?? "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sectionIds, offset]);

  return activeId;
};