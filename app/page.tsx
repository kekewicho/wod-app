import RoutineApp from './components/routine';
import { getWodData } from '@/lib/wod';

export default async function RoutinePage() {
  const typedRoutine = await getWodData();

  return (
    <RoutineApp routine={typedRoutine.routine} />
  );
}