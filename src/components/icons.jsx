import {
  LuFish, LuSatellite, LuMicroscope, LuSnowflake, LuBot, LuGlobe, LuEye, LuTarget, LuCpu, LuGauge,
  LuWrench, LuUsers, LuGraduationCap, LuFlaskConical, LuBuilding2, LuRocket, LuAward, LuFileBadge,
  LuShip, LuCalendarDays, LuTrophy, LuQuote, LuBookOpen, LuCamera, LuChevronDown,
  LuLinkedin, LuFileText,
} from 'react-icons/lu'

// Single place mapping content keys to Lucide line icons.
export const icons = {
  fish: LuFish, satellite: LuSatellite, microscope: LuMicroscope, snowflake: LuSnowflake, bot: LuBot,
  globe: LuGlobe, eye: LuEye, target: LuTarget, cpu: LuCpu, gauge: LuGauge, wrench: LuWrench,
  users: LuUsers, student: LuGraduationCap, flask: LuFlaskConical, building: LuBuilding2, rocket: LuRocket,
  award: LuAward, patent: LuFileBadge, ship: LuShip, calendar: LuCalendarDays, trophy: LuTrophy,
  quote: LuQuote, book: LuBookOpen, camera: LuCamera, chevron: LuChevronDown,
  linkedin: LuLinkedin, resume: LuFileText,
}

export function Icon({ name, ...rest }) {
  const C = icons[name]
  return C ? <C aria-hidden="true" {...rest} /> : null
}
