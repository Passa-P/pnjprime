import { useEffect, useRef, useState } from 'react';

// 👇 Fungsi buat ngubah File ke Base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

// 👇 Fungsi buat ngubah Base64 balik ke File
const base64ToFile = (base64, filename, mimeType) => {
  const arr = base64.split(',');
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mimeType });
};

// 👇 Baca dari sessionStorage (dipakai saat mount dan saat key berubah)
const loadState = (key, initialValue) => {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return initialValue;

    const parsed = JSON.parse(raw);

    // 👇 Konversi balik Base64 jadi File
    if (parsed.ktpFileBase64) {
      parsed.ktpFile = base64ToFile(parsed.ktpFileBase64, 'ktp.png', 'image/png');
      delete parsed.ktpFileBase64;
    }
    if (parsed.npwpFileBase64) {
      parsed.npwpFile = base64ToFile(parsed.npwpFileBase64, 'npwp.png', 'image/png');
      delete parsed.npwpFileBase64;
    }
    if (parsed.companyNpwpFileBase64) {
      parsed.companyNpwpFile = base64ToFile(parsed.companyNpwpFileBase64, 'npwp_company.png', 'image/png');
      delete parsed.companyNpwpFileBase64;
    }

    return parsed;
  } catch {
    return initialValue;
  }
};

export default function usePersistedState(key, initialValue) {
  const clearedRef = useRef(false);
  const keyRef = useRef(key);
  const [state, setState] = useState(() => loadState(key, initialValue));

  // Efek simpan: harus dideklarasikan SEBELUM efek muat ulang
  useEffect(() => {
    const saveState = async () => {
      if (clearedRef.current) return;
      if (keyRef.current !== key) return; // state ini masih milik key lama
      try {
        const toSave = { ...state };

        // 👇 Konversi File ke Base64 sebelum disimpen
        if (state.ktpFile instanceof File) {
          toSave.ktpFileBase64 = await fileToBase64(state.ktpFile);
          toSave.ktpFile = null; // Jangan simpen File aslinya
        }
        if (state.npwpFile instanceof File) {
          toSave.npwpFileBase64 = await fileToBase64(state.npwpFile);
          toSave.npwpFile = null;
        }
        if (state.companyNpwpFile instanceof File) {
          toSave.companyNpwpFileBase64 = await fileToBase64(state.companyNpwpFile);
          toSave.companyNpwpFile = null;
        }

        if (clearedRef.current) return;
        if (keyRef.current !== key) return; // key berubah selama await
        sessionStorage.setItem(key, JSON.stringify(toSave));
      } catch {
        /* storage penuh / diblokir: abaikan */
      }
    };

    saveState();
  }, [key, state]);

  // Efek muat ulang saat key berubah (mis. pindah ruangan tanpa unmount)
  useEffect(() => {
    if (keyRef.current === key) return;
    keyRef.current = key;
    clearedRef.current = false;
    setState(loadState(key, initialValue));
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const clear = () => {
    clearedRef.current = true;
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* abaikan */
    }
  };

  return [state, setState, clear];
}