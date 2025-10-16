
export type SettingType = "income" | "expense" | "payment" | null ;

export interface CreateSettingDTO {
  name: string;
  description?: string;
  type: SettingType;
}

export interface UpdateSettingDTO {
  _id: string;
  name?: string;
  description?: string;
}

export interface Setting {
  _id?: string;
  name: string;
  description?: string;
  type: SettingType;
}


export type GroupedSettings = {
  income: Setting[];
  expense: Setting[];
  payment: Setting[];
};