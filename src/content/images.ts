// Unsplash placeholders. Swap each for "cf:<image-id>" once the real photos are uploaded.
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  students: u("1523240795612-9a054b0db644"),
  laptops: u("1522202176988-66273c2fd55f"),
  graduates: u("1541339907198-e08756dedf3f"),
  writing: u("1434030216411-0b793f4b4173"),
  friends: u("1529156069898-49953e39b3ac"),
  meeting: u("1556761175-b413da4baf72"),
  team: u("1521737604893-d14cc237f11d"),
  office: u("1497366216548-37526070297c"),
  seminar: u("1540575467063-178a50c2df87"),
  campus: u("1562774053-701939374585"),
};

export const countryImages: Record<string, string> = {
  canada: u("1517935706615-2717063c2225"),
  usa: u("1496442226666-8d4d0e62e6e9"),
  uk: u("1513635269975-59663e0ac1ad"),
  australia: u("1506973035872-a4ec16b8e8d9"),
  "new-zealand": u("1507699622108-4be3abd695ad"),
  europe: u("1534351590666-13e3e96b5017"),
};

export const portraits = [
  u("1573496359142-b8d87734a5a2"),
  u("1560250097-0b93528c311a"),
  u("1580489944761-15a19d654956"),
  u("1507003211169-0a1dd7228f2d"),
];
