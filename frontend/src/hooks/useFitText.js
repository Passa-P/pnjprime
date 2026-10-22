import { useCallback, useLayoutEffect, useRef } from 'react';

/**
 * Hook untuk menyesuaikan font-size sebuah elemen DOM agar isinya muat
 * dalam SATU baris, tanpa mengubah lebar parent.
 *
 * Cara kerja singkat:
 *   1. Ukur lebar elemen (clientWidth) = ruang yang tersedia.
 *   2. Set font ke `max`, ukur lebar teks (scrollWidth).
 *   3. Jika muat → selesai.
 *   4. Jika tidak → binary search font-size antara `min..max`
 *      sampai ketemu ukuran terbesar yang masih muat.
 *
 * @param {Object}        opts
 * @param {number}        [opts.min=18]  Batas bawah font-size (px).
 * @param {number}        [opts.max=36]  Batas atas font-size (px).
 * @param {string|number} opts.deps      Nilai teks (mis. `count`).
 *                                       Perubahan nilai ini memicu re-fit.
 * @returns {{ ref: (el: HTMLElement|null) => void }}
 *          `ref` yang harus dipasang ke elemen target.
 */
export function useFitText({ min = 18, max = 36, deps }) {
  const elRef = useRef(null);

  // Fungsi inti: mengukur dan menyesuaikan font-size.
  const fit = useCallback(() => {
    const el = elRef.current;
    if (!el) return;

    // "ruang" tempat teks harus muat.
    const available = el.clientWidth;
    if (available <= 0) return;

    el.style.fontSize = `${max}px`;

    // Paksa browser melakukan reflow (recalculate layout) sekarang juga.
    // Tanpa ini, browser bisa mengembalikan scrollWidth lama (stale).
    void el.offsetWidth;

    // Jika teks sudah muat di ukuran max → tidak perlu mengecilkan.
    if (el.scrollWidth <= available) return;

    // --- Binary search ---
    let lo = min;       
    let hi = max;       
    let best = min;     // (fallback ke min)

    // Toleransi 0.5px: berhenti saat rentang sudah sangat sempit.
    // Ini cukup presisi untuk font-size (subpixel tidak terlihat).
    while (hi - lo > 0.5) {
      const mid = (lo + hi) / 2;

      el.style.fontSize = `${mid}px`;
      void el.offsetWidth; 

      if (el.scrollWidth <= available) {
        best = mid;
        lo = mid;
      } else {
        hi = mid;
      }
    }

    el.style.fontSize = `${Math.max(min, best)}px`;
  }, [min, max]);

  const ref = useCallback((el) => {
    // Jika sebelumnya sudah ada observer, putuskan dulu.
    if (elRef.current?.__ro) elRef.current.__ro.disconnect();

    // (bisa null saat unmount).
    elRef.current = el;

    if (!el) return;

    // ResizeObserver memantau perubahan ukuran elemen.
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    el.__ro = ro;
  }, [fit]);

  /**
   * useLayoutEffect #1 — Fit sinkron saat mount / saat `deps` berubah.
   *
   * useLayoutEffect berjalan SETELAH DOM ter-commit tapi SEBELUM browser paint.
   * useEffect terlalu telat — user bisa melihat frame font besar dulu.
   */
  useLayoutEffect(() => {
    fit();

    // Re-fit setelah custom font selesai load.
    // Masalah klasik: fit pertama pakai fallback font (lebar beda),
    // lalu font asli load → lebar teks berubah → font-size jadi tidak akurat.
    // `document.fonts.ready` resolve saat semua font selesai load.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) fit();
    });

    // Cleanup: jika effect re-run / unmount sebelum font selesai load,
    // jangan panggil fit() pada elemen yang mungkin sudah hilang.
    return () => {
      cancelled = true;
    };
  }, [fit, deps]);

  // useLayoutEffect #2 — Cleanup saat unmount.
  useLayoutEffect(() => () => {
    elRef.current?.__ro?.disconnect();
  }, []);
  
  return { ref };
}