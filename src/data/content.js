export const ST = {pilot:['st-pilot','Pilot'],dev:['st-dev','In development'],plan:['st-plan','Planned integration']}
export const MODS = [
 {"n": "Smart Health ID Card", "s": "pilot", "d": "A card carrying a unique Health ID, with barcode, QR and NFC."},
 {"n": "Healthcare SaaS", "s": "dev", "d": "A healthcare software module, currently in development."},
 {"n": "Emergency Link", "s": "pilot", "d": "Supports an emergency contact workflow. It does not replace emergency services."},
 {"n": "Personal Health Device", "s": "dev", "d": "A personal health device module, currently in development."},
 {"n": "AI-Assisted Support", "s": "dev", "d": "AI-assisted support, currently in development."},
 {"n": "Hospital Connectivity", "s": "plan", "d": "Planned integration with participating hospitals."},
 {"n": "Laboratory Connectivity", "s": "plan", "d": "Planned integration with laboratories."},
 {"n": "Pharmacy Connectivity", "s": "plan", "d": "Planned integration with pharmacies."},
 {"n": "Telemedicine Connectivity", "s": "plan", "d": "Planned integration with telemedicine services."},
 {"n": "Healthcare Analytics", "s": "dev", "d": "Healthcare analytics, currently in development."},
 {"n": "Smart Health Kiosk", "s": "dev", "d": "A smart health kiosk, currently in development."}
]

export const STEPS = [
 ["Get Your Smart Health ID", "Register for your Med Guardian Smart Health ID Card."],
 ["Activate Your Health Identity", "Complete the required registration and identity verification."],
 ["Connect Your Medical Information", "Add available medical documents through supported and authorised workflows."],
 ["Visit a Participating Provider", "Present your NFC card or QR code at a compatible hospital or clinic."],
 ["Approve Information Sharing", "Review the requested information and give consent through the configured authentication."],
 ["Connect with Your Doctor", "The authorised doctor can review the permitted available medical information."]
]

export const ESTEPS = [
 ["Patient presents Health ID", "The patient presents their Smart Health ID."],
 ["Emergency lookup", "An authorised responder initiates the emergency lookup."],
 ["Linked contacts displayed", "Eligible linked emergency contacts are displayed."],
 ["Contact selected", "The appropriate contact is selected."],
 ["Communication initiated", "Communication starts through a supported channel."]
]

export const NST = [
 {"n": "Card Presented", "sub": "Identified", "lv": 4, "c": "#f0a500", "x": "58%", "o": 1, "acc": "No access yet", "d": "The card identifies your Health ID. A tap or scan alone does not grant access."},
 {"n": "Authentication", "sub": "Verifying", "lv": 4, "c": "#f0a500", "x": "58%", "o": 1, "acc": "Verifying", "d": "Authorised users are verified before access is granted."},
 {"n": "Permissions", "sub": "Role check", "lv": 4, "c": "#f0a500", "x": "58%", "o": 1, "acc": "Verifying", "d": "Doctors, hospital staff and others get permissions suited to their roles."},
 {"n": "Consent", "sub": "Your choice", "lv": 4, "c": "#f0a500", "x": "58%", "o": 1, "acc": "Awaiting consent", "d": "You review the requested information and give consent."},
 {"n": "Access Granted", "sub": "Active", "lv": 4, "c": "#19c28c", "x": "58%", "o": 1, "acc": "Access active", "d": "Only permitted information is shared, and access is recorded."},
 {"n": "Session Closed", "sub": "Locked", "lv": 0, "c": "#e8404f", "x": "92%", "o": 0.15, "acc": "Access locked", "d": "The session expires or locks according to the configured access policy."}
]

export const FIELD = [
 ["Explore", "Explore the available Smart Health ID Cards."],
 ["Choose", "Choose the card that suits your requirements."],
 ["Pre-register", "Complete the pre-registration form."],
 ["Confirmation", "Receive registration confirmation and further instructions."],
 ["Activate", "Follow the activation and onboarding instructions when your card is issued."]
]

export const SEC = [
 ['Authentication','Verify authorised users before granting access.','<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'],
 ['Patient Consent','Sharing follows the configured consent workflow and legal requirements.','<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.5-4 3-6 6-6s5.5 2 6 6M17 8h4M17 12h4M17 16h4"/>'],
 ['Role-Based Permissions','Users receive permissions appropriate to their roles.','<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 12.5l3 3 6-7"/>'],
 ['Secure Data Transmission','Protect information exchanged between compatible systems.','<path d="M3 12h13M12 7l5 5-5 5M20 5v14"/>'],
 ['Controlled Record Sharing','Share only permitted information for the authorised purpose.','<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>'],
 ['Session Management','Sessions expire or lock according to the access policy.','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
 ['Access Audit Logs','Record relevant access activities for accountability.','<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5M8.5 11h5M11 8.5v5"/>'],
 ['Privacy-Conscious Design','Collect and display only what is necessary.','<path d="M3 12s3.5-6.5 9-6.5 9 6.5 9 6.5-3.5 6.5-9 6.5S3 12 3 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M4 4l16 16"/>']
]

export const WHO = [
 ['Patients','#1749d1',['Organised medical information','Easier hospital visits','Control over who has access'],'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.800 4-7 8-7s7.400 2.200 8 7"/>'],
 ['Doctors','#0a8a5c',['Faster access to available history','Prescription and report visibility','Clinical decisions stay with the doctor'],'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>'],
 ['Hospitals','#6a4de0',['Works alongside your existing HMS','Less repetitive document collection','Follow-up communication support'],'<path d="M4 21V5l8-2 8 2v16M9 21v-5h6v5M12 7v4M10 9h4"/>'],
 ['Families','#c98512',['Organised records for family members','Support for elderly members','Guardian and caregiver permissions'],'<path d="M12 20S4 14.500 4 9a4.500 4.500 0 0 1 8-2.600A4.500 4.500 0 0 1 20 9c0 5.500-8 11-8 11z"/>']
]
