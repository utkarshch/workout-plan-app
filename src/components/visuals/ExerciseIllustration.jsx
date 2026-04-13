import PushUp from './illustrations/PushUp'
import InclinePushUp from './illustrations/InclinePushUp'
import FloorPress from './illustrations/FloorPress'
import Squat from './illustrations/Squat'
import RomanianDeadlift from './illustrations/RomanianDeadlift'
import BentOverRow from './illustrations/BentOverRow'
import GluteBridge from './illustrations/GluteBridge'
import DeadBug from './illustrations/DeadBug'
import ShoulderPress from './illustrations/ShoulderPress'
import ReverseLunge from './illustrations/ReverseLunge'
import SumoSquat from './illustrations/SumoSquat'
import Superman from './illustrations/Superman'
import WallPlank from './illustrations/WallPlank'
import ScapularPushUp from './illustrations/ScapularPushUp'
import GenericExercise from './illustrations/GenericExercise'

const illustrationMap = {
  pushUp: PushUp,
  inclinePushUp: InclinePushUp,
  floorPress: FloorPress,
  squat: Squat,
  romanianDeadlift: RomanianDeadlift,
  bentOverRow: BentOverRow,
  gluteBridge: GluteBridge,
  deadBug: DeadBug,
  shoulderPress: ShoulderPress,
  reverseLunge: ReverseLunge,
  sumoSquat: SumoSquat,
  superman: Superman,
  wallPlank: WallPlank,
  scapularPushUp: ScapularPushUp,
  generic: GenericExercise,
}

export default function ExerciseIllustration({ exerciseId, illustrationKey, size = 100, accentColor = '#3B82F6' }) {
  const key = illustrationKey || exerciseId
  const Component = illustrationMap[key] ?? GenericExercise
  return (
    <div className="flex items-center justify-center">
      <Component size={size} accentColor={accentColor} />
    </div>
  )
}
