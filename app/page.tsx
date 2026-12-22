import RoutineApp from './components/routine';
import { getWodData } from '@/lib/wod';

export const dynamic = 'force-dynamic';

export default async function RoutinePage() {
  const { routines } = await getWodData();

  return (
    <RoutineApp routines={routines} />
  );
}