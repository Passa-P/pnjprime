import { useEffect, useState } from 'react';
import apiClient from '@/lib/apiClient';

const cache = new Map();

function useChildren(parent, enabled) {
  const [state, setState] = useState({ options: [], loading: false });

  useEffect(() => {
    if (!enabled) {
      setState({ options: [], loading: false });
      return;
    }

    let cancelled = false;
    const url = parent
      ? `/wilayah?parent=${encodeURIComponent(parent)}`
      : '/wilayah';

    if (cache.has(url)) {
      setState({ options: cache.get(url), loading: false });
      return;
    }

    setState({ options: [], loading: true });
    apiClient
      .get(url)
      .then(({ data: json }) => {
        const list = (json.data ?? json).map((i) => ({
          value: i.id,
          label: i.name,
        }));
        cache.set(url, list);
        if (!cancelled) setState({ options: list, loading: false });
      })
      .catch(() => !cancelled && setState({ options: [], loading: false }));

    return () => {
      cancelled = true;
    };
  }, [parent, enabled]);

  return state;
}

export default function useRegions({ provinceId, regencyId }) {
  const provinces = useChildren('', true);
  const regencies = useChildren(provinceId, !!provinceId);
  const districts = useChildren(regencyId, !!regencyId);
  return { provinces, regencies, districts };
}