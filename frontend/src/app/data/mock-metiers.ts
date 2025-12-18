import { MetierWithRole } from "../models/metier.model";

// Helper pour créer des permissions par défaut
const defaultPermissions = {
    can_create: false,
    can_modify: false,
    can_delete: false,
    can_view_archives: false,
    can_view_trash: false,
    can_view_dashboard: false,
    can_soft_delete: false,
    can_force_delete: false,
    can_view_all: false,
    can_view_history: false,
    can_validate: false,
    can_assign: false,
    can_export: false,
    // Keys revealed by linter
    can_manage_emails: false,
    can_archive: false,
    can_unarchive: false,
    can_restore_from_trash: false
};

// Spread defaultPermissions and override if needed
export const MOCK_ROLES_LIST = [
    { id: 1, code: 'admin', label: 'Administrateur', description: 'Accès total', permissions: { ...defaultPermissions, can_create: true, can_modify: true, can_delete: true, can_view_all: true } },
    { id: 2, code: 'responsable', label: 'Responsable', description: 'Responsable de service', permissions: { ...defaultPermissions, can_create: true, can_modify: true } },
    { id: 3, code: 'technicien', label: 'Technicien', description: 'Technicien support', permissions: { ...defaultPermissions, can_modify: true } },
    { id: 4, code: 'animateur', label: 'Animateur', description: 'Animateur régional', permissions: { ...defaultPermissions, can_view_all: true } },
    { id: 5, code: 'consultant', label: 'Consultant', description: 'Consultant externe', permissions: { ...defaultPermissions } }
];

export const MOCK_METIERS_LIST: MetierWithRole[] = [
    {
        num_metier: 1,
        nom_metier: 'Développeur Fullstack',
        code_region: 'FR',
        role: MOCK_ROLES_LIST[2]
    },
    {
        num_metier: 2,
        nom_metier: 'Chef de Projet',
        code_region: 'FR',
        role: MOCK_ROLES_LIST[1]
    },
    {
        num_metier: 3,
        nom_metier: 'Administrateur Système',
        code_region: 'FR',
        role: MOCK_ROLES_LIST[0]
    },
    {
        num_metier: 4,
        nom_metier: 'Gestionnaire Cotisants (Washburn)',
        code_region: 'IDF',
        role: null
    },
    {
        num_metier: 5,
        nom_metier: 'Expert Sécurité',
        code_region: 'FR',
        role: null
    },
    {
        num_metier: 6,
        nom_metier: 'Inspecteur du Recouvrement (Washburn)',
        code_region: 'ARA',
        role: MOCK_ROLES_LIST[4]
    },
    {
        num_metier: 7,
        nom_metier: 'Gestionnaire de Compte (Washburn)',
        code_region: 'PAC',
        role: null
    },
    {
        num_metier: 8,
        nom_metier: 'Directeur Régional',
        code_region: 'FR',
        role: MOCK_ROLES_LIST[3]
    }
];
