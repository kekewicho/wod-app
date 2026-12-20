import RoutineApp from './components/routine';
import { getWodData } from '@/lib/wod';

export default async function RoutinePage() {
  const { routines } = await getWodData();

  return (
    <RoutineApp routines={routines} />
  );
}