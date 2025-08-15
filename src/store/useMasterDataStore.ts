import { create } from "zustand";
interface ProcessStatus {
  id: number;
  label: string;
  value: number;
  isAvailable: boolean;
}

interface Role {
  id: number;
  label: string;
  code: string;
  description: string | null;
  isDeleted: boolean;
  createdBy: string;
  createdDate: string;
  updatedBy: string | null;
  updatedDate: string | null;
  userRoles: string | null;
  value: number;
}

interface KeyValue {
  key: string;
  value: number;
}

export interface MasterData {
  expenseTypes: any[];
  expenseSuppliers: any[];
  processStatuses: ProcessStatus[];
  revenueTypes: any[];
  revenueStatuses: any[];
  roles: Role[];
  fileStatus: KeyValue[];
  expenseTypesChildren: KeyValue[];
  applicationStatusEnums: KeyValue[];
  configKeys: string[];
}

export interface ConfigItem {
  id: number;
  key: string;
  value: string;
  createdBy: string;
  createdDate: string; // ISO 8601 date format
}

interface MasterDataState {
  masterData: MasterData;
  configs: ConfigItem[];
  loading: boolean;
  error: string | null;

  setMasterData: (masterData: MasterData) => void;
  setConfigs: (configs: ConfigItem[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

export const useMasterDataStore = create<MasterDataState>((set, get) => ({
  masterData: {
    expenseTypes: [],
    expenseSuppliers: [],
    processStatuses: [],
    revenueTypes: [],
    revenueStatuses: [],
    roles: [],
    fileStatus: [],
    expenseTypesChildren: [],
    applicationStatusEnums: [],
    configKeys: [],
  },
  configs: [],
  loading: false,
  error: null,

  setMasterData: (payload: MasterData) =>
    set((state) => ({ masterData: { ...state.masterData, ...payload } })),
  setConfigs: (payload: ConfigItem[]) =>
    set((state) => ({ configs: [...state.configs, ...payload] })),
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string) => set({ error }),
}));
