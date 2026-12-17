export interface FilterModel {
  first: number;
  rows: number;
  sortField?: string | null;
  sortOrder: number;
  globalFilter?: string | null;
}
