import type { Procedure } from '../types/index';

export const TOTAL_OFFLINE_PROCEDURES = 48;

export const PROCEDURES: Procedure[] = [
  {
    id: 'cni-biometrique',
    code: 'DGSN-01',
    category: 'identite',
    agency: 'DGSN',
    title: {
      fr: "Carte Nationale d'Identité (CNI)",
      en: 'National Identity Card (CNI)',
    },
    summary: {
      fr: 'Première demande ou renouvellement du titre officiel d’identité biométrique pour les citoyens de 18 ans et plus.',
      en: 'First application or renewal of the official biometric national identity card for citizens aged 18 and above.',
    },
    officialFeeFcfa: 10000,
    stampFeeFcfa: 10000,
    feeNote: {
      fr: 'Enrôlement biométrique et timbre inclus selon la tarification en vigueur (Loi de finances 2025/2026).',
      en: 'Biometric enrollment and fiscal stamp included under current rates (2025/2026 Finance Law).',
    },
    delay: {
      fr: '48 heures à 30 jours (récépissé immédiat)',
      en: '48 hours to 30 days (immediate receipt)',
    },
    legalBasis: 'Décret n°2016/375 du 04 août 2016 & Loi de Finances',
    whereToApply: {
      fr: "Centre d'Identification DGSN ou Commissariat territorialement compétent",
      en: 'DGSN Identification Center or competent local Police Station',
    },
    documents: [
      {
        id: 'cni-doc-1',
        required: true,
        label: {
          fr: 'Copie certifiée conforme d’acte de naissance',
          en: 'Certified true copy of birth certificate',
        },
      },
      {
        id: 'cni-doc-2',
        required: true,
        label: {
          fr: 'Certificat de nationalité camerounaise',
          en: 'Certificate of Cameroonian nationality',
        },
      },
      {
        id: 'cni-doc-3',
        required: false,
        label: {
          fr: 'Copie de l’acte de mariage (pour femme mariée)',
          en: 'Copy of marriage certificate (for married women)',
        },
      },
      {
        id: 'cni-doc-4',
        required: false,
        label: {
          fr: 'Certificat de perte (en cas de perte de l’ancienne CNI)',
          en: 'Certificate of loss (if previous ID was lost)',
        },
      },
      {
        id: 'cni-doc-5',
        required: true,
        label: {
          fr: 'Justificatif de profession ou attestation de scolarité',
          en: 'Proof of occupation or school enrollment certificate',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Pré-enrôlement & paiement', en: 'Pre-enrollment & payment' },
        detail: {
          fr: 'Effectuer le paiement officiel (Mobile Money / banque agréée ou guichet DGSN) et obtenir le reçu sécurisé.',
          en: 'Complete official fee payment (approved Mobile Money / bank or DGSN counter) and obtain the secure receipt.',
        },
      },
      {
        order: 2,
        title: { fr: 'Enrôlement biométrique', en: 'Biometric enrollment' },
        detail: {
          fr: 'Présenter les originaux au poste d’identification pour la capture photo, empreintes et signature.',
          en: 'Present original documents at the identification post for photo, fingerprint, and signature capture.',
        },
      },
      {
        order: 3,
        title: { fr: 'Retrait de la carte', en: 'Card collection' },
        detail: {
          fr: 'Conserver le récépissé jusqu’à la notification SMS de disponibilité au centre d’enrôlement.',
          en: 'Keep the receipt until SMS notification confirms card availability at your enrollment center.',
        },
      },
    ],
    vigilanceNote: {
      fr: 'Aucun frais supplémentaire n’est dû pour la photo sur place ou le plastifiage du récépissé.',
      en: 'No extra fee is charged for on-site photos or receipt lamination.',
    },
  },
  {
    id: 'passeport-biometrique',
    code: 'DGSN-02',
    category: 'identite',
    agency: 'DGSN',
    title: {
      fr: 'Passeport biométrique ordinaire',
      en: 'Ordinary Biometric Passport',
    },
    summary: {
      fr: 'Titre de voyage international valable 5 ans, délivré après pré-enrôlement en ligne sur passcam.cm.',
      en: 'International travel document valid for 5 years, issued after online pre-enrollment on passcam.cm.',
    },
    officialFeeFcfa: 110000,
    stampFeeFcfa: 110000,
    feeNote: {
      fr: 'Timbre passeport officiel unique de 110 000 FCFA payé via les canaux agréés (passcam.cm / MTN MoMo / Orange Money / banques).',
      en: 'Single official passport stamp of 110,000 FCFA paid via approved channels (passcam.cm / Mobile Money / partner banks).',
    },
    delay: {
      fr: '48 heures ouvrées (après enrôlement validé)',
      en: '48 working hours (after validated enrollment)',
    },
    legalBasis: 'Décret n°2021/347 du 14 juin 2021 & Loi de Finances',
    whereToApply: {
      fr: 'Délégation Régionale de la Sûreté Nationale ou Centre National de Production des Passeports',
      en: 'Regional Delegation of National Security or National Passport Production Center',
    },
    documents: [
      {
        id: 'pass-doc-1',
        required: true,
        label: {
          fr: 'Fiche de pré-enrôlement imprimée (passcam.cm) avec rendez-vous',
          en: 'Printed pre-enrollment form (passcam.cm) with appointment',
        },
      },
      {
        id: 'pass-doc-2',
        required: true,
        label: {
          fr: 'Original et photocopie de la CNI en cours de validité',
          en: 'Original and photocopy of valid National ID Card',
        },
      },
      {
        id: 'pass-doc-3',
        required: true,
        label: {
          fr: 'Copie certifiée conforme de l’acte de naissance',
          en: 'Certified true copy of birth certificate',
        },
      },
      {
        id: 'pass-doc-4',
        required: false,
        label: {
          fr: 'Autorisation parentale légalisée (pour les mineurs)',
          en: 'Legalized parental authorization (for minors)',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Pré-enrôlement en ligne', en: 'Online pre-enrollment' },
        detail: {
          fr: 'Saisir vos informations sur le portail officiel passcam.cm, régler le timbre et choisir votre créneau.',
          en: 'Fill in your details on the official passcam.cm portal, pay the stamp fee, and select your appointment slot.',
        },
      },
      {
        order: 2,
        title: { fr: 'Capture biométrique', en: 'Biometric capture' },
        detail: {
          fr: 'Se présenter à l’heure du rendez-vous avec tous les originaux pour vérification et prise d’empreintes.',
          en: 'Attend your appointment with all original documents for verification and fingerprint capture.',
        },
      },
      {
        order: 3,
        title: { fr: 'Retrait personnel', en: 'Personal collection' },
        detail: {
          fr: 'Retirer personnellement le passeport muni du récépissé et de la CNI.',
          en: 'Collect your passport in person with your receipt and National ID card.',
        },
      },
    ],
    vigilanceNote: {
      fr: 'Ne versez jamais d’argent à un intermédiaire : le paiement s’effectue exclusivement par référence générée.',
      en: 'Never pay cash to intermediaries: payment is made strictly using your generated official reference.',
    },
  },
  {
    id: 'casier-judiciaire-b3',
    code: 'MINJ-01',
    category: 'justice',
    agency: 'MINJUSTICE',
    title: {
      fr: 'Extrait de casier judiciaire (Bulletin n°3)',
      en: 'Criminal Record Extract (Bulletin No. 3)',
    },
    summary: {
      fr: 'Document officiel attestant l’absence ou l’existence de condamnations pénales, requis pour emplois et concours.',
      en: 'Official certificate stating criminal record status, required for employment, visas, and public competitive exams.',
    },
    officialFeeFcfa: 2500,
    stampFeeFcfa: 1500,
    feeNote: {
      fr: '1 timbre fiscal de 1 500 FCFA + frais de greffe officiels (~1 000 FCFA selon le Tribunal de Première Instance).',
      en: '1 fiscal stamp of 1,500 FCFA + official court registry fee (~1,000 FCFA at the Court of First Instance).',
    },
    delay: {
      fr: '24 à 72 heures ouvrées',
      en: '24 to 72 working hours',
    },
    legalBasis: 'Code de Procédure Pénale (Art. 573 et suivants)',
    whereToApply: {
      fr: 'Tribunal de Première Instance (TPI) du lieu de naissance (ou Casier Central MINJUSTICE pour nés à l’étranger)',
      en: 'Court of First Instance of your birthplace (or MINJUSTICE Central Registry if born abroad)',
    },
    documents: [
      {
        id: 'b3-doc-1',
        required: true,
        label: {
          fr: 'Copie simple ou certifiée de l’acte de naissance',
          en: 'Copy of birth certificate',
        },
      },
      {
        id: 'b3-doc-2',
        required: true,
        label: {
          fr: 'Photocopie de la CNI ou du passeport',
          en: 'Photocopy of National ID Card or passport',
        },
      },
      {
        id: 'b3-doc-3',
        required: true,
        label: {
          fr: 'Timbre fiscal de 1 500 FCFA',
          en: '1,500 FCFA fiscal stamp',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Dépôt au greffe du TPI', en: 'Filing at Court Registry' },
        detail: {
          fr: 'Déposer la demande manuscrite ou le formulaire avec les pièces au greffe du casier judiciaire.',
          en: 'Submit your request form and supporting documents at the criminal record registry.',
        },
      },
      {
        order: 2,
        title: { fr: 'Vérification et signature', en: 'Verification & signature' },
        detail: {
          fr: 'Le greffier vérifie les registres et soumet le bulletin au Procureur de la République.',
          en: 'The registrar checks court records and submits the bulletin to the State Prosecutor.',
        },
      },
      {
        order: 3,
        title: { fr: 'Retrait du Bulletin n°3', en: 'Collection of Bulletin No. 3' },
        detail: {
          fr: 'Récupérer le document timbré et signé (valable 3 mois).',
          en: 'Collect the stamped and signed extract (valid for 3 months).',
        },
      },
    ],
  },
  {
    id: 'acte-naissance-bunec',
    code: 'BUNEC-01',
    category: 'etat-civil',
    agency: 'BUNEC',
    title: {
      fr: 'Déclaration & Acte de naissance',
      en: 'Birth Declaration & Certificate',
    },
    summary: {
      fr: 'Établissement gratuit de l’acte de naissance dans le délai légal de 90 jours suivant l’accouchement.',
      en: 'Free issuance of a birth certificate within the legal 90-day period following birth.',
    },
    officialFeeFcfa: 0,
    stampFeeFcfa: 0,
    feeNote: {
      fr: 'Établissement de l’acte original 100% GRATUIT dans les 90 jours. (Copie certifiée conforme ultérieure : timbre communal de 500 à 1 000 FCFA).',
      en: 'Original certificate issuance is 100% FREE within 90 days. (Later certified copies require a 500–1,000 FCFA municipal stamp).',
    },
    delay: {
      fr: 'Immédiat à 7 jours ouvrés',
      en: 'Immediate to 7 working days',
    },
    legalBasis: 'Ordonnance n°81-02 du 29 juin 1981 modifiée (Loi 2011/011)',
    whereToApply: {
      fr: "Centre d'état civil de la Mairie du lieu de naissance",
      en: 'Civil Status Registry at the Municipal Council of the place of birth',
    },
    documents: [
      {
        id: 'naiss-doc-1',
        required: true,
        label: {
          fr: 'Déclaration de naissance délivrée par l’hôpital ou le centre de santé',
          en: 'Birth notification issued by the hospital or health center',
        },
      },
      {
        id: 'naiss-doc-2',
        required: true,
        label: {
          fr: 'Photocopies des CNI du père et de la mère',
          en: 'Photocopies of both parents’ National ID Cards',
        },
      },
      {
        id: 'naiss-doc-3',
        required: false,
        label: {
          fr: 'Copie de l’acte de mariage (si parents mariés)',
          en: 'Copy of marriage certificate (if parents are married)',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Déclaration hospitalière', en: 'Hospital birth notice' },
        detail: {
          fr: 'Récupérer l’attestation de naissance signée par la formation sanitaire (délai recommandé : 30 jours).',
          en: 'Obtain the birth notice signed by the medical facility (recommended within 30 days).',
        },
      },
      {
        order: 2,
        title: { fr: 'Enregistrement à la Mairie', en: 'Council registration' },
        detail: {
          fr: 'Déposer le dossier au centre d’état civil avant le 90e jour pour éviter une procédure de jugement supplétif.',
          en: 'Submit documents at the municipal civil status center before day 90 to avoid court declaratory proceedings.',
        },
      },
    ],
    vigilanceNote: {
      fr: 'Au-delà de 90 jours, un jugement supplétif auprès du Tribunal compétent devient obligatoire.',
      en: 'After 90 days, a declaratory court judgment becomes mandatory.',
    },
  },
  {
    id: 'certificat-nationalite',
    code: 'MINJ-02',
    category: 'justice',
    agency: 'MINJUSTICE',
    title: {
      fr: 'Certificat de nationalité camerounaise',
      en: 'Certificate of Cameroonian Nationality',
    },
    summary: {
      fr: 'Pièce authentique prouvant la nationalité camerounaise, indispensable pour la CNI et les concours publics.',
      en: 'Authentic document proving Cameroonian nationality, essential for National ID cards and civil service exams.',
    },
    officialFeeFcfa: 2500,
    stampFeeFcfa: 1500,
    feeNote: {
      fr: '1 timbre fiscal de 1 500 FCFA + droits de greffe légaux (environ 1 000 FCFA).',
      en: '1 fiscal stamp of 1,500 FCFA + statutory court fees (approx. 1,000 FCFA).',
    },
    delay: {
      fr: '3 à 7 jours ouvrés',
      en: '3 to 7 working hours / days',
    },
    legalBasis: 'Loi n°68-LF-3 du 11 juin 1968 portant Code de la Nationalité',
    whereToApply: {
      fr: 'Tribunal de Première Instance du lieu de résidence ou de naissance',
      en: 'Court of First Instance of your place of residence or birth',
    },
    documents: [
      {
        id: 'nat-doc-1',
        required: true,
        label: {
          fr: 'Copie certifiée conforme de l’acte de naissance du demandeur',
          en: 'Certified copy of applicant’s birth certificate',
        },
      },
      {
        id: 'nat-doc-2',
        required: true,
        label: {
          fr: 'Photocopie de la CNI d’au moins un parent camerounais (ou acte de naissance)',
          en: 'Photocopy of at least one Cameroonian parent’s ID (or birth certificate)',
        },
      },
      {
        id: 'nat-doc-3',
        required: true,
        label: {
          fr: 'Timbre fiscal de 1 500 FCFA',
          en: '1,500 FCFA fiscal stamp',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Demande au Président du TPI', en: 'Request to TPI President' },
        detail: {
          fr: 'Soumettre une demande timbrée accompagnée des preuves de filiation au secrétariat du TPI.',
          en: 'Submit a stamped application with parentage proof to the Court President’s secretariat.',
        },
      },
      {
        order: 2,
        title: { fr: 'Signature et délivrance', en: 'Signature & issuance' },
        detail: {
          fr: 'Retirer le certificat signé par le Président du Tribunal de Première Instance.',
          en: 'Collect the certificate signed by the President of the Court of First Instance.',
        },
      },
    ],
  },
  {
    id: 'creation-entreprise-cfce',
    code: 'APME-01',
    category: 'entreprise',
    agency: 'CFCE / DGI',
    title: {
      fr: 'Création d’entreprise (RCCM & NIU)',
      en: 'Business Registration (RCCM & Tax ID)',
    },
    summary: {
      fr: 'Immatriculation complète d’un établissement (ETS) ou SARL au guichet unique CFCE avec RCCM et NIU fiscal.',
      en: 'Complete business registration (Sole Proprietorship or LLC) at the CFCE one-stop shop including RCCM and NIU.',
    },
    officialFeeFcfa: 41500,
    feeNote: {
      fr: '41 500 FCFA pour un Établissement individuel (ETS) · 51 500 FCFA pour une SARL sans notaire (statuts sous seing privé).',
      en: '41,500 FCFA for Sole Proprietorship (ETS) · 51,500 FCFA for an LLC (private deed articles).',
    },
    delay: {
      fr: '72 heures ouvrées (Guichet Unique)',
      en: '72 working hours (One-Stop Shop)',
    },
    legalBasis: 'Acte Uniforme OHADA & Loi sur les PME',
    whereToApply: {
      fr: 'Centre de Formalités de Création d’Entreprises (CFCE) ou portail mybusiness.cm',
      en: 'Business Creation Formalities Center (CFCE) or mybusiness.cm portal',
    },
    documents: [
      {
        id: 'cfce-doc-1',
        required: true,
        label: {
          fr: 'Photocopie de la CNI ou du passeport du promoteur',
          en: 'Photocopy of promoter’s National ID or passport',
        },
      },
      {
        id: 'cfce-doc-2',
        required: true,
        label: {
          fr: 'Extrait de casier judiciaire B3 (ou déclaration sur l’honneur sous 75 jours)',
          en: 'Criminal record extract B3 (or sworn declaration valid 75 days)',
        },
      },
      {
        id: 'cfce-doc-3',
        required: true,
        label: {
          fr: 'Plan de localisation du siège social + contrat de bail (ou titre foncier)',
          en: 'Office location sketch map + lease agreement (or land title)',
        },
      },
      {
        id: 'cfce-doc-4',
        required: false,
        label: {
          fr: 'Statuts de la société (pour SARL / SAS)',
          en: 'Articles of Association (for LLC / SAS)',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Dépôt du dossier au CFCE', en: 'Filing at CFCE' },
        detail: {
          fr: 'Vérifier la disponibilité du nom commercial et régler les frais de création au guichet unique.',
          en: 'Verify trade name availability and pay registration fees at the one-stop counter.',
        },
      },
      {
        order: 2,
        title: { fr: 'Obtention RCCM & Attestation NIU', en: 'Receive RCCM & NIU' },
        detail: {
          fr: 'Retirer simultanément le Registre du Commerce (RCCM) et le Numéro d’Identifiant Unique (impots.cm).',
          en: 'Collect both the Trade Register (RCCM) and Unique Tax ID (impots.cm) together.',
        },
      },
    ],
  },
  {
    id: 'permis-conduire-b',
    code: 'MINT-01',
    category: 'transport',
    agency: 'MINT',
    title: {
      fr: 'Permis de conduire (Catégorie B)',
      en: 'Driving License (Category B)',
    },
    summary: {
      fr: 'Examen et délivrance du permis sécurisé pour véhicules de tourisme après formation en auto-école agréée.',
      en: 'Examination and issuance of secure passenger car driving license after training at an accredited driving school.',
    },
    officialFeeFcfa: 26500,
    stampFeeFcfa: 16500,
    feeNote: {
      fr: 'Droits d’examen et timbre fiscal officiel : ~26 500 FCFA (hors frais de formation librement fixés par l’auto-école).',
      en: 'Official exam fees and fiscal stamps: ~26,500 FCFA (excluding driving school tuition fees).',
    },
    delay: {
      fr: '15 à 30 jours après réussite pratique',
      en: '15 to 30 days after passing practical exam',
    },
    legalBasis: 'Arrêté MINT portant réglementation des permis de conduire',
    whereToApply: {
      fr: 'Auto-école agréée & Délégation Régionale des Transports',
      en: 'Accredited Driving School & Regional Delegation of Transport',
    },
    documents: [
      {
        id: 'perm-doc-1',
        required: true,
        label: {
          fr: 'Photocopie certifiée de la CNI et de l’acte de naissance',
          en: 'Certified photocopy of National ID and birth certificate',
        },
      },
      {
        id: 'perm-doc-2',
        required: true,
        label: {
          fr: 'Certificat médical d’aptitude à la conduite (médecin agréé)',
          en: 'Medical fitness certificate for driving (approved physician)',
        },
      },
      {
        id: 'perm-doc-3',
        required: true,
        label: {
          fr: '4 photos d’identité 4x4 couleur sur fond blanc',
          en: '4 color 4x4 passport photos on white background',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Formation théorique & pratique', en: 'Theory & practical training' },
        detail: {
          fr: 'Suivre le cursus en auto-école agréée MINT et valider l’inscription à la session d’examen.',
          en: 'Complete training at a MINT-accredited school and confirm exam session registration.',
        },
      },
      {
        order: 2,
        title: { fr: 'Épreuves Code & Conduite', en: 'Highway code & road test' },
        detail: {
          fr: 'Réussir l’examen écrit du code de la route puis l’épreuve de conduite sur circuit.',
          en: 'Pass the written highway code exam followed by the practical road driving test.',
        },
      },
      {
        order: 3,
        title: { fr: 'Titre provisoire puis biométrique', en: 'Provisional then biometric card' },
        detail: {
          fr: 'Retirer le titre provisoire en attendant la production de la carte biométrique définitive.',
          en: 'Collect the provisional license pending production of the permanent biometric card.',
        },
      },
    ],
  },
  {
    id: 'attestation-niu-dgi',
    code: 'DGI-01',
    category: 'entreprise',
    agency: 'DGI / MINFI',
    title: {
      fr: 'Attestation d’Immatriculation Fiscale (NIU)',
      en: 'Tax Registration Certificate (NIU)',
    },
    summary: {
      fr: 'Obtention instantanée et gratuite en ligne du Numéro d’Identifiant Unique pour particuliers et entreprises.',
      en: 'Instant, free online issuance of the Unique Tax Identification Number for individuals and businesses.',
    },
    officialFeeFcfa: 0,
    stampFeeFcfa: 0,
    feeNote: {
      fr: 'Procédure 100% GRATUITE en ligne sur teledeclaration-dgi.cm ou impots.cm.',
      en: '100% FREE online procedure via teledeclaration-dgi.cm or impots.cm.',
    },
    delay: {
      fr: 'Immédiat (téléchargement PDF)',
      en: 'Immediate (PDF download)',
    },
    legalBasis: 'Code Général des Impôts du Cameroun',
    whereToApply: {
      fr: 'Portail officiel de la Direction Générale des Impôts (impots.cm)',
      en: 'Official portal of the Directorate General of Taxation (impots.cm)',
    },
    documents: [
      {
        id: 'niu-doc-1',
        required: true,
        label: {
          fr: 'Numéro de CNI ou passeport valide',
          en: 'Valid National ID or passport number',
        },
      },
      {
        id: 'niu-doc-2',
        required: true,
        label: {
          fr: 'Numéro de téléphone personnel & adresse de résidence',
          en: 'Personal phone number & residential address',
        },
      },
    ],
    steps: [
      {
        order: 1,
        title: { fr: 'Saisie sur impots.cm', en: 'Entry on impots.cm' },
        detail: {
          fr: 'Renseigner le formulaire d’immatriculation en ligne (particulier salarié, non-salarié ou personne morale).',
          en: 'Complete the online registration form (individual salaried, self-employed, or corporate entity).',
        },
      },
      {
        order: 2,
        title: { fr: 'Téléchargement avec QR code', en: 'Download with QR code' },
        detail: {
          fr: 'Télécharger immédiatement l’attestation comportant le QR code d’authenticité DGI.',
          en: 'Immediately download the certificate carrying the official DGI verification QR code.',
        },
      },
    ],
  },
];
