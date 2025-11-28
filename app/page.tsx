import RoutineApp from './components/routine';
import ROUTINE_DATA from "../public/wod.json";
import { RoutineData } from './type';

const typedRoutine = ROUTINE_DATA as RoutineData;


export default async function RoutinePage() {
  return (
    <RoutineApp routine={typedRoutine.routine} />
  )
}