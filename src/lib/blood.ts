import { BLOOD_GROUPS, type BloodGroup } from './types';

/** Red cells are safe when the patient has every antigen the donor has. */
export const canGive = (donor: BloodGroup, patient: BloodGroup) =>
  ['A', 'B', '+'].every((antigen) => !donor.includes(antigen) || patient.includes(antigen));

export const patientsFor = (donor: BloodGroup) => BLOOD_GROUPS.filter((group) => canGive(donor, group));
export const donorsFor = (patient: BloodGroup) => BLOOD_GROUPS.filter((group) => canGive(group, patient));

export function listGroups(groups: readonly string[]) {
  if (groups.length === BLOOD_GROUPS.length) return 'every blood group';
  if (groups.length < 2) return groups[0] ?? '';
  return `${groups.slice(0, -1).join(', ')} and ${groups.at(-1)}`;
}
