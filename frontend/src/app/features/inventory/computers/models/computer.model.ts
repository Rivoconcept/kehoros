import type { Collaborator } from '../../../collaborators/models/collaborator.model';

export enum ComputerType {
  LAPTOP = 'LAPTOP',
  DESKTOP = 'DESKTOP',
  SERVER = 'SERVER',
}

export enum AssetStatus {
  IN_USE = 'IN_USE',
  IN_STOCK = 'IN_STOCK',
  REPAIR = 'REPAIR',
  RETIRED = 'RETIRED',
}

export enum TechnicalStatus {
  FUNCTIONAL = 'FUNCTIONAL',
  DEFECTIVE = 'DEFECTIVE',
  TO_CHECK = 'TO_CHECK',
  TO_REPLACE = 'TO_REPLACE',
}

export interface Computer {
  id: string;
  entity: string | null;
  type: ComputerType | null;
  brand: string | null;
  model: string | null;
  processor: string | null;
  ram: string | null;
  storageCapacity: string | null;
  osVersion: string | null;
  label: string;
  purchaseDate: string | null;
  collaboratorId: string | null;
  collaborator?: Collaborator | null;
  location: string | null;
  status: AssetStatus | null;
  technicalStatus: TechnicalStatus | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface CreateComputerPayload {
  entity?: string;
  type?: ComputerType;
  brand?: string;
  model?: string;
  processor?: string;
  ram?: string;
  storageCapacity?: string;
  osVersion?: string;
  label: string;
  purchaseDate?: string;
  userId?: string;
  location?: string;
  status?: AssetStatus;
  technicalStatus?: TechnicalStatus;
}

export type UpdateComputerPayload = Partial<CreateComputerPayload>;
