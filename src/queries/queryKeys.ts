export const queryKeys = {
  qasr: {
    all: ['qasr'] as const,
    search: (query: string) => ['qasr', 'search', query] as const,
  },
  qurbani: {
    all: ['qurbani'] as const,
  },
} as const;
