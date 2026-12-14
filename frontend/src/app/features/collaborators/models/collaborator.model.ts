export interface Collaborator {
  id: string;
  matricule: string;
  nom: string;
  prenoms: string | null;
  email: string;
  fonction: string | null;
  niveau: string | null;
  pole: string | null;
  departement: string | null;
  manager: string | null;
  supervisor: string | null;
  pays: string | null;
  equipeFr: string | null;
  verticale: string | null;
  accesDrive: boolean;
  abilityDelegation: boolean;
  delegatedMail: string | null;
  noticed: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCollaboratorPayload {
  matricule: string;
  nom: string;
  prenoms?: string;
  email: string;
  fonction?: string;
  niveau?: string;
  pole?: string;
  departement?: string;
  manager?: string;
  supervisor?: string;
  pays?: string;
  equipeFr?: string;
  verticale?: string;
  accesDrive?: boolean;
  abilityDelegation?: boolean;
  delegatedMail?: string;
  noticed?: string;
}

export type UpdateCollaboratorPayload = Partial<Omit<CreateCollaboratorPayload, 'matricule'>>;
