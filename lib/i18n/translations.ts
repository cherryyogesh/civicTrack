export type Language = 'en' | 'te';

export interface TranslationDictionary {
  // Brand & Header
  appTitle: string;
  appSubtitle: string;
  tagline: string;
  stateGov: string;
  portalSubtitle: string;
  selectPortal: string;
  fieldEmpLoginNav: string;
  muniHeadLoginNav: string;
  stateAdminLoginNav: string;

  // Nav Links
  navHome: string;
  navLodge: string;
  navTrack: string;
  navHealth: string;
  navLogin: string;

  // Homepage Hero & Sections
  heroBanner: string;
  heroTitle1: string;
  heroTitle2: string;
  heroDesc: string;
  btnLodge: string;
  btnTrack: string;
  trackSectionTitle: string;
  trackSectionSubtitle: string;
  trackPlaceholder: string;
  btnSearchStatus: string;
  servicesTitle: string;
  servicesSubtitle: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;

  // Categories
  catGarbage: string;
  catGarbageDesc: string;
  catDrainage: string;
  catDrainageDesc: string;
  catWater: string;
  catWaterDesc: string;
  catRoad: string;
  catRoadDesc: string;
  catStreetlight: string;
  catStreetlightDesc: string;
  catSanitation: string;
  catSanitationDesc: string;
  catFallenTree: string;
  catFallenTreeDesc: string;
  catOther: string;
  catOtherDesc: string;

  // How it works steps
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;
  step5Title: string;
  step5Desc: string;
  step6Title: string;
  step6Desc: string;

  // Complaint Lodge Form
  lodgeTitle: string;
  lodgeSubtitle: string;
  stepCountPrefix: string;
  step1Header: string;
  choosePhotoBtn: string;
  photoGuide: string;
  nextConfirmLocation: string;
  step2Header: string;
  locationTitle: string;
  btnAutoGps: string;
  detectingGps: string;
  coordLat: string;
  coordLng: string;
  manualAddressLabel: string;
  applyCorrectionBtn: string;
  btnBack: string;
  nextCategory: string;
  step3Header: string;
  selectCategoryLabel: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  btnReviewSubmission: string;
  step4Header: string;
  reviewCategory: string;
  reviewCoords: string;
  reviewAddress: string;
  reviewDesc: string;
  btnSubmitComplaint: string;
  submittingText: string;

  // Success Acknowledgement
  successTitle: string;
  successHeader: string;
  trackingCodeLabel: string;
  scanQrNotice: string;
  regDateLabel: string;
  jurisdictionLabel: string;
  initialStatusLabel: string;
  slaConfigLabel: string;
  btnPrintReceipt: string;
  btnTrackTimeline: string;

  // Public Tracker Page
  trackerTitle: string;
  trackerSubtitle: string;
  searchTimelineBtn: string;
  notFoundTitle: string;
  notFoundDesc: string;
  workflowTitle: string;
  targetDeadline: string;

  // Citizen Verification Widget
  verificationTitle: string;
  beforeEvidence: string;
  afterEvidence: string;
  questionResolved: string;
  ratingLabel: string;
  feedbackPlaceholder: string;
  btnConfirmResolved: string;
  btnReopenComplaint: string;
  reopenPrompt: string;

  // Logins
  fieldPortalTitle: string;
  fieldPortalSubtitle: string;
  muniPortalTitle: string;
  muniPortalSubtitle: string;
  statePortalTitle: string;
  statePortalSubtitle: string;
  officialEmailLabel: string;
  passwordLabel: string;
  btnSignIn: string;

  // Statuses
  statusRegistered: string;
  statusForwarded: string;
  statusAssigned: string;
  statusInProgress: string;
  statusCompletionSubmitted: string;
  statusUnderVerification: string;
  statusResolved: string;
  statusReopened: string;
  statusClosed: string;
  statusRoutingReview: string;

  // Footer
  footerTitle: string;
  footerGovNotice: string;
  privacyPolicy: string;
  termsOfService: string;
  accessibility: string;
  systemHealth: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    appTitle: 'CivicTrack',
    appSubtitle: 'Municipal Public Grievance & Service Monitoring System',
    tagline: 'Report. Track. Resolve.',
    stateGov: 'Government of Andhra Pradesh',
    portalSubtitle: 'Official Municipal Public Grievance Portal',
    selectPortal: 'Select Portal',
    fieldEmpLoginNav: 'Field Employee Login',
    muniHeadLoginNav: 'Municipal Head Portal',
    stateAdminLoginNav: 'State Administrator Portal',

    navHome: 'Home',
    navLodge: 'Lodge Complaint',
    navTrack: 'Track Complaint',
    navHealth: 'Health Diagnostics',
    navLogin: 'Official Login',

    heroBanner: 'Official Municipal Grievance Platform',
    heroTitle1: 'Report Civic Issues.',
    heroTitle2: 'Track Progress. Verify Resolution.',
    heroDesc:
      'CivicTrack connects citizens directly with municipal officials. Submit grievances with photo evidence and GPS location. No account registration required.',
    btnLodge: 'LODGE A COMPLAINT',
    btnTrack: 'TRACK YOUR COMPLAINT',
    trackSectionTitle: 'Track an Existing Grievance',
    trackSectionSubtitle: 'Enter your 14-digit Public Tracking Code (e.g. CT-AP-2026-000101)',
    trackPlaceholder: 'e.g. CT-AP-2026-000101',
    btnSearchStatus: 'Search Status',
    servicesTitle: 'Municipal Services & Categories',
    servicesSubtitle: 'Select a category to lodge a specific public grievance',
    howItWorksTitle: 'How CivicTrack Operates',
    howItWorksSubtitle:
      'Automated municipal workflow with SLA tracking, field officer dispatch, and mandatory citizen verification.',

    catGarbage: 'Garbage Accumulation',
    catGarbageDesc: 'Waste removal & sanitation',
    catDrainage: 'Drainage & Sewage',
    catDrainageDesc: 'Overflow & pipeline leakage',
    catWater: 'Drinking Water',
    catWaterDesc: 'Pipe bursts & supply disruption',
    catRoad: 'Roads & Potholes',
    catRoadDesc: 'Surface damage & repair',
    catStreetlight: 'Streetlights',
    catStreetlightDesc: 'Faulty lamps & dark spots',
    catSanitation: 'Public Sanitation',
    catSanitationDesc: 'Community toilet maintenance',
    catFallenTree: 'Fallen Trees',
    catFallenTreeDesc: 'Path obstruction removal',
    catOther: 'Other Grievance',
    catOtherDesc: 'General municipal issues',

    step1Title: '1. Report',
    step1Desc: 'Upload photo & description',
    step2Title: '2. Locate',
    step2Desc: 'Auto GPS ward detection',
    step3Title: '3. Forward',
    step3Desc: 'Routed to Municipal Head',
    step4Title: '4. Assign',
    step4Desc: 'Dispatched to officer with SLA',
    step5Title: '5. Resolve',
    step5Desc: 'Field evidence photo uploaded',
    step6Title: '6. Verify',
    step6Desc: 'Citizen confirms fix & rates',

    lodgeTitle: 'Lodge a Public Grievance',
    lodgeSubtitle:
      'No account required. All submissions are automatically routed to municipal officers with SLA tracking.',
    stepCountPrefix: 'Step',
    step1Header: '1. Upload Photographic Evidence',
    choosePhotoBtn: 'Choose Photo / Take Picture',
    photoGuide: 'Supported: JPG, PNG, WebP (Max 10MB). Image integrity is verified.',
    nextConfirmLocation: 'Next: Confirm GIS Location',
    step2Header: '2. Verify Location & Ward Jurisdiction',
    locationTitle: 'Location & Ward Jurisdiction Detection',
    btnAutoGps: 'Use Auto GPS',
    detectingGps: 'Detecting GPS...',
    coordLat: 'Latitude Coordinate',
    coordLng: 'Longitude Coordinate',
    manualAddressLabel: 'Address / Landmark (Manual Correction)',
    applyCorrectionBtn: 'Apply Manual Location Correction',
    btnBack: 'Back',
    nextCategory: 'Next: Select Category',
    step3Header: '3. Category & Description',
    selectCategoryLabel: 'Select Complaint Category *',
    descriptionLabel: 'Grievance Description (Optional)',
    descriptionPlaceholder: 'Provide additional details regarding location landmarks or nature of issue...',
    btnReviewSubmission: 'Review Submission',
    step4Header: '4. Final Review & Confirmation',
    reviewCategory: 'Category:',
    reviewCoords: 'Location Coordinates:',
    reviewAddress: 'Address Landmark:',
    reviewDesc: 'Description:',
    btnSubmitComplaint: 'SUBMIT COMPLAINT',
    submittingText: 'Registering Complaint...',

    successTitle: 'Official Municipal Grievance Acknowledgement',
    successHeader: 'Complaint Successfully Registered',
    trackingCodeLabel: 'Public Tracking Code',
    scanQrNotice: 'Scan to track status anytime',
    regDateLabel: 'Registration Date:',
    jurisdictionLabel: 'Routing Jurisdiction:',
    initialStatusLabel: 'Initial Status:',
    slaConfigLabel: 'Configured SLA:',
    btnPrintReceipt: 'Print / Save Acknowledgement',
    btnTrackTimeline: 'Track Public Timeline',

    trackerTitle: 'Public Grievance Tracker',
    trackerSubtitle: 'Track status, view completion proof, and verify resolution without login.',
    searchTimelineBtn: 'Search Complaint Timeline',
    notFoundTitle: 'Complaint Not Found',
    notFoundDesc: 'No matching complaint record found for code',
    workflowTitle: 'Audit Workflow Timeline',
    targetDeadline: 'SLA Target Deadline',

    verificationTitle: 'Citizen Resolution Verification',
    beforeEvidence: 'Initial Issue Evidence (Before)',
    afterEvidence: 'Field Officer Completion Evidence (After)',
    questionResolved: 'Has this civic issue been satisfactorily resolved?',
    ratingLabel: 'Rating (1 to 5 Stars)',
    feedbackPlaceholder: 'Optional feedback / comments...',
    btnConfirmResolved: 'YES - CONFIRM RESOLUTION',
    btnReopenComplaint: 'NO - REOPEN COMPLAINT',
    reopenPrompt: 'Please state the reason for reopening this complaint:',

    fieldPortalTitle: 'Field Employee Portal',
    fieldPortalSubtitle: 'Secure Authentication for Municipal Field Inspectors & Maintenance Officers',
    muniPortalTitle: 'Municipal Head Portal',
    muniPortalSubtitle: 'Jurisdiction Management, Officer Assignment & Evidence Approvals',
    statePortalTitle: 'State Administrator Portal',
    statePortalSubtitle: 'Statewide Oversight, District Performance, Hotspot GIS & Analytics',
    officialEmailLabel: 'Official Email / ID',
    passwordLabel: 'Password',
    btnSignIn: 'SIGN IN',

    statusRegistered: 'REGISTERED',
    statusForwarded: 'FORWARDED',
    statusAssigned: 'ASSIGNED',
    statusInProgress: 'IN PROGRESS',
    statusCompletionSubmitted: 'COMPLETION SUBMITTED',
    statusUnderVerification: 'UNDER VERIFICATION',
    statusResolved: 'RESOLVED',
    statusReopened: 'REOPENED',
    statusClosed: 'CLOSED',
    statusRoutingReview: 'ROUTING REVIEW REQUIRED',

    footerTitle: 'CivicTrack V2.0 — Municipal Public Grievance & Service Monitoring System',
    footerGovNotice: 'Government of Andhra Pradesh • Official Public Service Workflow Portal',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    accessibility: 'Accessibility',
    systemHealth: 'System Health',
  },
  te: {
    appTitle: 'సివిక్ ట్రాక్',
    appSubtitle: 'మున్సిపల్ పబ్లిక్ ఫిర్యాదులు & సేవా పర్యవేక్షణ వ్యవస్థ',
    tagline: 'నివేదించండి. ట్రాక్ చేయండి. పరిష్కరించండి.',
    stateGov: 'ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    portalSubtitle: 'అధికారిక మున్సిపల్ ఫిర్యాదుల పోర్టల్',
    selectPortal: 'పోర్టల్ ఎంచుకోండి',
    fieldEmpLoginNav: 'ఫీల్డ్ ఉద్యోగి లాగిన్',
    muniHeadLoginNav: 'మున్సిపల్ హెడ్ పోర్టల్',
    stateAdminLoginNav: 'రాష్ట్ర అడ్మినిస్ట్రేటర్ పోర్టల్',

    navHome: 'హోమ్',
    navLodge: 'ఫిర్యాదు చేయండి',
    navTrack: 'ఫిర్యాదు ట్రాకింగ్',
    navHealth: 'సిస్టమ్ హెల్త్',
    navLogin: 'అధికారిక లాగిన్',

    heroBanner: 'అధికారిక మున్సిపల్ ఫిర్యాదుల పర్యవేక్షణ వ్యవస్థ',
    heroTitle1: 'పౌర సమస్యలను నివేదించండి.',
    heroTitle2: 'పురోగతిని ట్రాక్ చేయండి. పరిష్కారాన్ని ధృవీకరించండి.',
    heroDesc:
      'సివిక్ ట్రాక్ పౌరులను మున్సిపల్ అధికారులతో నేరుగా అనుసంధానిస్తుంది. ఫోటో ఆధారం మరియు GPS స్థానంతో ఫిర్యాదులు నమోదు చేయండి. అకౌంట్ నమోదు అవసరం లేదు.',
    btnLodge: 'ఫిర్యాదు నమోదు చేయండి',
    btnTrack: 'మీ ఫిర్యాదును ట్రాక్ చేయండి',
    trackSectionTitle: 'ఉన్న ఫిర్యాదును ట్రాక్ చేయండి',
    trackSectionSubtitle: 'మీ 14-అంకెల ట్రాకింగ్ కోడ్‌ను నమోదు చేయండి (ఉదా: CT-AP-2026-000101)',
    trackPlaceholder: 'ఉదా: CT-AP-2026-000101',
    btnSearchStatus: 'స్థితిని శోధించండి',
    servicesTitle: 'మున్సిపల్ సేవలు & విభాగాలు',
    servicesSubtitle: 'ఫిర్యాదు చేయడానికి సేవా విభాగాన్ని ఎంచుకోండి',
    howItWorksTitle: 'సివిక్ ట్రాక్ ఎలా పనిచేస్తుంది',
    howItWorksSubtitle:
      'SLA ట్రాకింగ్, ఫీల్డ్ ఆఫీసర్ కేటాయింపు మరియు తప్పనిసరి పౌరుల ధృవీకరణతో స్వయంచాలక మున్సిపల్ వర్క్‌ఫ్లో.',

    catGarbage: 'చెత్త & వ్యర్థాల తొలగింపు',
    catGarbageDesc: 'చెత్త సేకరణ & పారిశుధ్యం',
    catDrainage: 'డ్రైనేజీ మురుగునీటి సమస్య',
    catDrainageDesc: 'మురుగు పొంగిపొర్లుట & పైప్‌లైన్ లీకేజీ',
    catWater: 'మంచినీటి సరఫరా',
    catWaterDesc: 'పైప్‌లైన్ లీకేజీలు & నీటి సరఫరా సమస్య',
    catRoad: 'రోడ్డు గుంతలు & దెబ్బతిన్న రోడ్లు',
    catRoadDesc: 'రహదారి మరమ్మతులు & గుంతలు పూడ్చుట',
    catStreetlight: 'వీధి దీపాల రిపేరు',
    catStreetlightDesc: 'పనిచేయని వీధి దీపాలు',
    catSanitation: 'పబ్లిక్ టాయిలెట్ పరిశుభ్రత',
    catSanitationDesc: 'సమూహ శౌచాలయాల నిర్వహణ',
    catFallenTree: 'చెట్టు విరిగిపడటం / మార్గం అడ్డంకి',
    catFallenTreeDesc: 'రహదారి అడ్డంకుల తొలగింపు',
    catOther: 'ఇతర మున్సిపల్ ఫిర్యాదులు',
    catOtherDesc: 'సాధారణ మున్సిపల్ సమస్యలు',

    step1Title: '1. నివేదించండి',
    step1Desc: 'ఫోటో అప్‌లోడ్ చేయండి & వివరించండి',
    step2Title: '2. స్థానాన్ని గుర్తించండి',
    step2Desc: 'GPS ఆటో వార్డు గుర్తింపు',
    step3Title: '3. పంపించండి',
    step3Desc: 'మున్సిపాలిటీకి ఆటో-రూటింగ్',
    step4Title: '4. కేటాయించండి',
    step4Desc: 'ఫీల్డ్ ఆఫీసర్‌కు SLA కేటాయింపు',
    step5Title: '5. పరిష్కరించండి',
    step5Desc: 'పని పూర్తి ఫోటో సమర్పణ',
    step6Title: '6. ధృవీకరించండి',
    step6Desc: 'పౌరులు పరిష్కారాన్ని ధృవీకరిస్తారు',

    lodgeTitle: 'పబ్లిక్ ఫిర్యాదును నమోదు చేయండి',
    lodgeSubtitle:
      'అకౌంట్ నమోదు అవసరం లేదు. అన్ని ఫిర్యాదులు SLA ట్రాకింగ్‌తో మున్సిపల్ అధికారులకు నేరుగా వెళ్తాయి.',
    stepCountPrefix: 'దశ',
    step1Header: '1. ఫోటో ఆధారాన్ని అప్‌లోడ్ చేయండి',
    choosePhotoBtn: 'ఫోటోను ఎంచుకోండి / తీయండి',
    photoGuide: 'మద్దతు: JPG, PNG, WebP (గరిష్టంగా 10MB).',
    nextConfirmLocation: 'తదుపరి: GIS స్థానాన్ని ధృవీకరించండి',
    step2Header: '2. స్థానం & వార్డు సరిహద్దు ధృవీకరణ',
    locationTitle: 'స్థానం & వార్డు సరిహద్దు గుర్తింపు',
    btnAutoGps: 'ఆటో GPS ఉపయోగించండి',
    detectingGps: 'GPS స్థానాన్ని గుర్తిస్తోంది...',
    coordLat: 'అక్షాంశం (Latitude)',
    coordLng: 'రేఖాంశం (Longitude)',
    manualAddressLabel: 'చిరునామా / ల్యాండ్‌మార్క్ (మాన్యువల్ దిద్దుబాటు)',
    applyCorrectionBtn: 'మాన్యువల్ స్థాన దిద్దుబాటును వర్తించండి',
    btnBack: 'వెనుకకు',
    nextCategory: 'తదుపరి: వర్గాన్ని ఎంచుకోండి',
    step3Header: '3. ఫిర్యాదు వర్గం & వివరణ',
    selectCategoryLabel: 'ఫిర్యాదు వర్గాన్ని ఎంచుకోండి *',
    descriptionLabel: 'ఫిర్యాదు వివరణ (ఐచ్ఛికం)',
    descriptionPlaceholder: 'సమస్య లేదా స్థాన గుర్తులకు సంబంధించిన అదనపు వివరాలను అందించండి...',
    btnReviewSubmission: 'సమర్పణను సమీక్షించండి',
    step4Header: '4. చివరి సమీక్ష & నిర్ధారణ',
    reviewCategory: 'ఫిర్యాదు వర్గం:',
    reviewCoords: 'స్థాన నిరూపకాలు:',
    reviewAddress: 'చిరునామా గుర్తు:',
    reviewDesc: 'వివరణ:',
    btnSubmitComplaint: 'ఫిర్యాదు సమర్పించండి',
    submittingText: 'ఫిర్యాదు నమోదవుతోంది...',

    successTitle: 'అధికారిక మున్సిపల్ ఫిర్యాదు రసీదు',
    successHeader: 'ఫిర్యాదు విజయవంతంగా నమోదైంది',
    trackingCodeLabel: 'పబ్లిక్ ట్రాకింగ్ కోడ్',
    scanQrNotice: 'స్థితిని ఎప్పుడైనా ట్రాక్ చేయడానికి స్క్యాన్ చేయండి',
    regDateLabel: 'నమోదు తేదీ:',
    jurisdictionLabel: 'మున్సిపాలిటీ పరిధి:',
    initialStatusLabel: 'ప్రారంభ స్థితి:',
    slaConfigLabel: 'నిర్ణీత SLA సమయం:',
    btnPrintReceipt: 'రసీదును ప్రింట్ / సేవ్ చేయండి',
    btnTrackTimeline: 'పబ్లిక్ టైమ్‌లైన్ ట్రాక్ చేయండి',

    trackerTitle: 'పబ్లిక్ ఫిర్యాదుల ట్రాకర్',
    trackerSubtitle: 'లాగిన్ లేకుండానే స్థితిని ట్రాక్ చేయండి, పరిష్కార ఫోటోను చూడండి మరియు ధృవీకరించండి.',
    searchTimelineBtn: 'ఫిర్యాదు టైమ్‌లైన్ శోధించండి',
    notFoundTitle: 'ఫిర్యాదు కనుగొనబడలేదు',
    notFoundDesc: 'కోడ్‌కి సరిపోయే ఫిర్యాదు రికార్డు లేదు',
    workflowTitle: 'ఆడిట్ వర్క్‌ఫ్లో టైమ్‌లైన్',
    targetDeadline: 'SLA గడువు తేదీ',

    verificationTitle: 'పౌరుల పరిష్కార ధృవీకరణ',
    beforeEvidence: 'ప్రారంభ సమస్య ఫోటో (ముందు)',
    afterEvidence: 'ఫీల్డ్ ఆఫీసర్ పరిష్కార ఫోటో (తర్వాత)',
    questionResolved: 'ఈ సమస్య సంతృప్తికరంగా పరిష్కరించబడిందా?',
    ratingLabel: 'రేటింగ్ (1 నుండి 5 నక్షత్రాలు)',
    feedbackPlaceholder: 'మీ అభిప్రాయం / వ్యాఖ్యలు...',
    btnConfirmResolved: 'అవును - పరిష్కారాన్ని నిర్ధారించండి',
    btnReopenComplaint: 'కాదు - ఫిర్యాదును మళ్లీ తెరవండి',
    reopenPrompt: 'ఈ ఫిర్యాదును మళ్లీ తెరవడానికి గల కారణాన్ని పేర్కొనండి:',

    fieldPortalTitle: 'ఫీల్డ్ ఉద్యోగి పోర్టల్',
    fieldPortalSubtitle: 'మున్సిపల్ ఫీల్డ్ ఇన్‌స్పెక్టర్లు & ఆఫీసర్ల లాగిన్',
    muniPortalTitle: 'మున్సిపల్ హెడ్ పోర్టల్',
    muniPortalSubtitle: 'అధికారుల కేటాయింపు & పరిష్కార సమీక్ష పోర్టల్',
    statePortalTitle: 'రాష్ట్ర అడ్మినిస్ట్రేటర్ పోర్టల్',
    statePortalSubtitle: 'రాష్ట్రవ్యాప్త పర్యవేక్షణ, జిల్లా పనితీరు & విశ్లేషణ',
    officialEmailLabel: 'అధికారిక ఈమెయిల్ / ID',
    passwordLabel: 'పాస్‌వర్డ్',
    btnSignIn: 'లాగిన్ అవ్వండి',

    statusRegistered: 'నమోదైంది',
    statusForwarded: 'ఫార్వర్డ్ చేయబడింది',
    statusAssigned: 'కేటాయించబడింది',
    statusInProgress: 'పురోగతిలో ఉంది',
    statusCompletionSubmitted: 'పూర్తి సమర్పించబడింది',
    statusUnderVerification: 'పరిశీలనలో ఉంది',
    statusResolved: 'పరిష్కరించబడింది',
    statusReopened: 'మళ్లీ తెరిచారు',
    statusClosed: 'మూసివేయబడింది',
    statusRoutingReview: 'రూటింగ్ సమీక్ష అవసరం',

    footerTitle: 'సివిక్ ట్రాక్ V2.0 — మున్సిపల్ పబ్లిక్ ఫిర్యాదులు & సేవా పర్యవేక్షణ వ్యవస్థ',
    footerGovNotice: 'ఆంధ్రప్రదేశ్ ప్రభుత్వం • అధికారిక పౌర సేవా వర్క్‌ఫ్లో పోర్టల్',
    privacyPolicy: 'గోప్యతా విధానం',
    termsOfService: 'నిబంధనలు',
    accessibility: 'యాక్సెసిబిలిటీ',
    systemHealth: 'సిస్టమ్ హెల్త్',
  },
};

export function getTranslation(lang: Language = 'en'): TranslationDictionary {
  return translations[lang] || translations.en;
}
