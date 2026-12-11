export type MockId = number | string | { $oid: string };

export const normalizeMockId = (id: MockId): string =>
  typeof id === 'object' ? id.$oid : String(id);
