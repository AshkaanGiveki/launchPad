import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import type { ReactNode } from 'react'

const defaultOptions = {
  defaultOptions: {
    queries: { retry: 1, staleTime: 1000 * 60 },
  },
}

interface ProvidersProps {
  children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient(defaultOptions))
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
