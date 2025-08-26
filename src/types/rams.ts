export interface RAMSFormData {
  id?: string;
  created_at?: string;
  updated_at?: string;
  rams_number?: string;
  // Project Information
  reference: string;
  client_id?: string;
  client_name: string;
  project_id?: string;
  site_manager: string;
  assessor: string;
  approved_by: string;

  // Site Information
  address_line1: string;
  address_line2: string;
  address_line3: string;
  site_town: string;
  site_county: string;
  post_code: string;
  site_hours: string;
  supervision: string;
  description?: string;
  sequence?: string;
  stability?: string;
  special_permits?: string;
  workers?: string;
  tools_equipment?: string;
  plant_equipment?: string;
  lighting?: string;
  deliveries?: string;
  services?: string;
  access_equipment?: string;
  hazardous_equipment?: string;
  welfare_first_aid?: string;
  nearest_hospital?: string;
  fire_action_plan?: string;
  protection_of_public?: string;
  clean_up?: string;
  order_of_works_safety?: string;
  order_of_works_task?: 'groundworks' | 'custom';
  order_of_works_custom?: string;
  delivery_info?: string;
  groundworks_info?: string;
  additional_info?: string;
  ppe?: string[];
  hazards?: any[];
}

export const ASSESSOR_OPTIONS = [
  'C. Harris',
  'M. Heartgrove',
  'G. Catania',
  'R. Barrett',
  'R. Stewart'
] as const;

export type Assessor = typeof ASSESSOR_OPTIONS[number];

// Default values for RAMS form fields
export const RAMS_DEFAULTS = {
  APPROVED_BY: 'R. Stewart',
  SITE_HOURS: "8.00 AM – 18.00 PM Monday to Friday, or site specific. Extensions with agreement.",
  DESCRIPTION: 'Excavation and installation of footings in preparation for padel courts and canopy.',
  SEQUENCE: `The site will be set up to ensure that removal of materials and storage of new items do not restrict access or egress in any way. All waste will be removed form site daily to avoid any accumulation.`,
  SUPERVISION: 'The works will be managed by the site foreman outlined above. Site management will provide authorisation to begin work. All official communication will be through Robert Stewart or other appointed representatives of On Point Groundworks, especially if there are any adjustments to the project whilst work is being carried out.',
  STABILITY: 'No structural works will be undertaken during this project to existing buildings.',
  SPECIAL_PERMITS: 'No special construction permits will be required for this project. Any equipment that is hired will have its own permits from the supplier.',
  WORKERS: 'Skilled and experienced workers from On Point Groundworks Ltd. Groundwork plant equipment machine operators (diggers, dumpers, rollers, Vac Ex) are expected to hold the appropriate training and certification to be able to use the machinery and plant equipment.',
  TOOLS_EQUIPMENT: 'Hand tools: (non-powered), 110v Powered tools including drills.',
  LIGHTING: 'Construction will be undertaken outside where adequate daylight is sufficient and there will be no need for additional lighting.',
  DELIVERIES: 'Supplier deliveries will be carried out in their licenced HGV, or dumper trucks.',
  SERVICES: 'Main power will be utilised for the 110V tools using centre tap earth electrical transformers. If 240V is required for construction tools, additional transformers will be used along with an RCD breaker.',
  ACCESS_EQUIPMENT: 'Work will not be carried out on any towers or at heights.',
  HAZARDOUS_EQUIPMENT: 'No hazardous substances will be used.',
  WELFARE_FIRST_AID: 'Welfare & first aid facilities on site to be utilised, to be advised on induction. First Aider: Connor Harris, Mason Hartgrove. First Aid Kit Locations: First aid boxes and eye wash kits will be available within site vehicles.',
  FIRE_ACTION_PLAN: 'Where possible, workers will follow the existing fire safety plan for the site, including using the designated evacuation points. Additionally, the work performed by On Point Groundworks Ltd involves groundworks, where the risk of fire is low. The heavy-duty machinery we hire undergoes servicing and maintenance before use. When raising fire alarm awareness, workers should not use an air horn, klaxon or whistle, as there may be other construction trades who will not be using the same awareness method so they will not understand. However, in the unlikely event of a fire on site—whether originating from a vehicle, machinery, or other trades/equipment not associated with us—the following practices should be observed:',
  PROTECTION_OF_PUBLIC: 'The construction site will be cordoned off and vacant whilst the works are ongoing. Such cordon will be made by site "main/prime contractors" who have hired On Point Groundworks Ltd. "Main/prime contractor" will always ensure the safety of the public, including suitable fencing, cones, and warning signs. The access/egress to the site is destructed to authorised persons only and the site will be manned daily.',
  CLEAN_UP: `1. All waste must be taken back to the van in the appropriate waste boxes to be disposed at commercial waste sites
2. Final checks of the installation area will be carried out to achieve the best possible and highest standard
3. Remove all equipment and leave no waste behind
4. Client site representative or/and On Point Groundworks Ltd will sign off on completion of the work`,
  ORDER_OF_WORKS_SAFETY: `1. PPE is required as advised above before entering and working on site
2. Unload from the van and transport the materials to the working area, as instructed below
3. Workers will adhere to site rules and communicate with site manager as required
4. Power cables will be covered down using mats where possible and if required`,
  ORDER_OF_WORKS_TASK: 'groundworks' as const,
  DELIVERY_INFO: `1. On Point Groundworks Ltd workers will inform site management, other trades of material deliveries due in for that day. This communication is vital, so all parties are aware of deliveries for the project.
2. Once a supplier arrives with their delivery, our workers will guide the vehicle to the working area as near as possible.
3. Depending on the materials, the driver of the vehicle will either have equipment to unload the materials, to which our workers will then transport to the working area – using trolleys or carts, to minimise manual handling.
4. If the materials being delivered are sand, concrete or other aggregates, then our workers will lay down tarpaulin to ensure any spillages can be contained. Materials will be poured into dump trucks that our workers will drive to the working area.`,
  GROUNDWORKS_INFO: `1. Set out and mark up ring-beam perimeter as per planning drawing.
2. Cut and break out existing tarmac surface in line with the proposed ring-beam.
3. Excavate the strip foundation and remove all waste to the designated area for soil/waste collection.
4. Excavate and install ducting for power to courts. The route for this to be discussed on site with client.
5. Build timber shuttering and install the footing.
6. Pour concrete. Tamp and hand finish to ensure suitable surface to take the court structure. Note: the concrete will be taken by dump truck from mixer to the courts where possible to avoid spillage.
7. Remote shuttering, back fill the ring-beam with hardcore and whacker.
8. Power wash existing tarmac surface, add keying agent if required.
9. Lay 30mm of hand finished 6m tarmac ready for the erection of the courts and laying of the astro court surface.
10. Clean site and remove all waste/rubbish and excess materials in accordance with UK law and correct disposal.`
} as const;

// PPE Constants
export const PRIORITY_PPE: string[] = [
  'Safety Gloves',
  'Safety Footwear',
  'Hi Vis Clothing',
  'Hard Hat',
  'Safety Goggles',
  'Hearing Protection',
  'Protective Clothing',
  'P3 Masks',
  'Face Shield',
  'Respirator Hoods',
];

export const OTHER_PPE: string[] = [
  'Connect an earth terminal to the ground',
  'Disconnect before carrying out maintenance or repair',
  'Disconnect mains plug from electrical outlet',
  'Disinfect surface',
  'Disinfect your hands',
  'Ensure continuous ventilation',
  'Entry only with supervisor outside',
  'General mandatory action sign',
  'Install locks and keep locked',
  'Install or check guard',
  'Opaque eye protection must be worn',
  'Place trash in the bin',
  'Refer to instruction manual',
  'Secure gas cylinders',
  'Sound your horn',
  'Use barrier cream',
  'Use breathing equipment',
  'Use footbridge',
  'Use footwear with antistatic or antispark features',
  'Use gas detector',
  'Use guard to protect from injury from the table saw',
  'Use handrail',
  'Use protective apron',
  'Use this walkway',
  'Ventilate before and during entering',
  'Wash your hands',
  'Wear a safety harness',
  'Wear a welding mask',
  'Wear safety belts',
];

// Map of PPE names to their filenames
export const PPE_FILENAMES = {
  'Safety Gloves': 'wear-protective-gloves.png',
  'Safety Footwear': 'wear-foot-protection.png',
  'Hi Vis Clothing': 'wear-high-visibility-clothing.png',
  'Hard Hat': 'wear-head-protection.png',
  'Safety Goggles': 'wear-eye-protection.png',
  'Hearing Protection': 'wear-ear-protection.png',
  'Protective Clothing': 'wear-protective-clothing.png',
  'P3 Masks': 'wear-a-mask.png',
  'Face Shield': 'wear-a-face-shield.png',
  'Respirator Hoods': 'wear-respiratory-protection.png',
  'Connect an earth terminal to the ground': 'connect-an-earth-terminal-to-the-ground.png',
  'Disconnect before carrying out maintenance or repair': 'disconnect-before-carrying-out-maintenance-or-repair.png',
  'Disconnect mains plug from electrical outlet': 'disconnect-mains-plug-from-electrical-outlet.png',
  'Disinfect surface': 'disinfect-surface.png',
  'Disinfect your hands': 'disinfect-your-hands.png',
  'Ensure continuous ventilation': 'ensure-continuous-ventilation.png',
  'Entry only with supervisor outside': 'entry-only-with-supervisor-outside.png',
  'General mandatory action sign': 'general-mandatory-action-sign.png',
  'Install locks and keep locked': 'install-locks-and-keep-locked.png',
  'Install or check guard': 'install-or-check-guard.png',
  'Opaque eye protection must be worn': 'opaque-eye-protection-must-be-worn.png',
  'Place trash in the bin': 'place-trash-in-the-bin.png',
  'Refer to instruction manual': 'refer-to-instruction-manual.png',
  'Secure gas cylinders': 'secure-gas-cylinders.png',
  'Sound your horn': 'sound-your-horn.png',
  'Use barrier cream': 'use-barrier-cream.png',
  'Use breathing equipment': 'use-breathing-equipment.png',
  'Use footbridge': 'use-footbridge.png',
  'Use footwear with antistatic or antispark features': 'use-footwear-with-anti-static-or-anti-spark-features.png',
  'Use gas detector': 'use-gas-detector.png',
  'Use guard to protect from injury from the table saw': 'use-guard-to-protect-from-injury-from-the-table-saw.png',
  'Use handrail': 'use-handrail.png',
  'Use protective apron': 'use-protective-apron.png',
  'Use this walkway': 'use-this-walkway.png',
  'Ventilate before and during entering': 'ventilate-before-and-during-entering.png',
  'Wash your hands': 'wash-your-hands.png',
  'Wear a safety harness': 'wear-a-safety-harness.png',
  'Wear a welding mask': 'wear-a-welding-mask.png',
  'Wear safety belts': 'wear-safety-belts.png',
} as const;

export type PPEItem = string;

// Backward compatibility
export const DEFAULT_SITE_HOURS = RAMS_DEFAULTS.SITE_HOURS; 