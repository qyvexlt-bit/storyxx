import { STAFF_NAME, type Staff } from '@/lib/config';

export function StaffTag({ staff }: { staff: Staff }) {
  if (staff === 'user') return null;
  return <span className={`badge staff-${staff}`}>{STAFF_NAME[staff]}</span>;
}
