import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';

export function useCreateFromRoute() {
  const { create } = useLocalSearchParams<{ create?: string }>();
  const router = useRouter();
  const [creating, setCreating] = useState(false);

  const setOpen = (open: boolean) => {
    setCreating(open);
    if (!open && create === '1') router.setParams({ create: undefined });
  };
  return [creating || create === '1', setOpen] as const;
}
