// Copyright Alejandro Martínez Corriá and the Thinkube contributors
// SPDX-License-Identifier: Apache-2.0
// Original 24-unit pen drawings. Slightly bowed edges and asymmetric turns
// stay in the paths, so the artwork never jitters between renders.
const ring = 'M12 2.3C-1 2-1 22 12.4 21.7C25 21.5 24.7 2 11 2.4'
const face = 'M3 5Q2 3 5 3.2L20 3Q22 3 21.4 6L21 19Q21 21.5 18 21L4 21.3Q2 21 2.6 18Z'
const tick = 'M6.7 12.4L10.5 16Q14 11 17.6 8.6'
const cross = 'M8.5 8.4L15.6 15.8M16 8Q12 11 8.4 16'
const bang = 'M12 8L12.2 13M12 16.4l.1.1'
const page = 'M5 2.4Q9 2 14 2.4L20 8L19.6 21.5Q12 22 4.5 21.5Z M14 2.6L13.8 8.3L19.6 8'
const lines = 'M8 12L16 11.8M8 16Q11 15.6 14 16'
const person = 'M12 3C6.5 2.6 6.4 11 12 11C17.3 11 17.6 2.5 11.4 3M4 21Q4 14 12 14.5Q20 14 20.3 20.5'
const eye = 'M2 12Q11-4 22 12Q12 27 2 12M12 9C8 9 8 15 12 15C16 15 16 9 12 9'
const bolt = 'M14 2L4 13L11.2 13.4L10 22Q14 17 20 10.4L13 10Z'
const cube = 'M3 7L12 2.4L21 6.8L20.7 17L12 21.6L3 17ZM3 7L12 11.7L21 7M12 12L12.2 21'
const tray = 'M3 16L3.4 21Q12 20.5 20.8 21L21 16'
const pen = 'M4 15L16.5 2.5Q20 3 21.5 7L8.6 19.8L2.6 21.5ZM14 5L19 9M4 15L8 19'
const spin = 'M20.5 9C17-2 2 1 3 13Q4 22 14 21Q19 20 21 15M21 3L20.8 9L15 8.7'
const arrow = 'M2.6 12.4Q12 11.5 21 12M14 5L21.5 12Q18 15 14 19.4'
const chevron = 'M8.5 4.5Q12 8 16 12L8.3 19.7'
const dot = (x,y) => `M${x} ${y}l.35.15`
const oval = (x,y,r) => `M${x-r} ${y}a${r} ${r+.15} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 -${2*r} 0`
const monitor = 'M2 4Q12 3.4 22 4L21.5 17L2.5 16.8ZM12 17L12.2 21M7 21L17 20.8'
const pause = 'M9 8L9.2 16M15 8L14.8 16'
const paths = {
  CirclePause:ring+pause,
  Folder:'M2 5Q2 3 4 3.5H9L12 7H20Q22 7 22 9L21.5 19Q21 21 19 20.5H4Q2 21 2 19Z',
  FolderOpen:'M2.5 19L2 4H9L12 7H20V10M2.5 20L6 10L22 10L19 20Z',
  GitCompare:oval(6,5,2.4)+oval(18,19,2.4)+'M6 8V15Q6 19 10 19H12M10 16L13 19L10 22M18 16V9Q18 5 14 5H12M14 2L11 5L14 8',
  Languages:'M2 6H14M8 2V6M12 6Q10 14 3 17M5 10Q7 14 11 15M12 22L17 10L22 22M14 18H20',
  ListOrdered:'M3 4L5 3V7M3 11Q7 8 6 11L3 14H6M3 17Q8 16 5 19Q8 22 3 21M10 5H22M10 12H21M10 19H22',
  PackageOpen:'M3 9L8 4L12 7L17 4L22 9L18 12L12 9L6 12ZM4 11V17L12 22L20 17V11M12 9V21',
  Pause:'M6 4L10 4V20L6 20ZM14 4H18L18 20H14Z',
  Plug:'M6 9H18V13C18 21 6 21 6 13ZM9 3V9M15 3V9M12 19V22',
  RotateCcw:'M3 9C7-2 22 1 21 13Q20 22 10 21Q5 20 3 15M3 3L3 9L9 8.7',
  Send:'M2 10L22 2L15 22L11 14ZM11 14L21 3',
  Square:face,
  Unplug:'M4 13L11 20Q5 24 2 18ZM13 4L20 11Q24 4 18 2ZM7 15L10 12M10 18L13 15M3 3L6 6M18 18L21 21',

  Activity:'M2 12L7 12.3L10 3Q12 12 14.4 21L17 11.8L22 12',
  AlertCircle:ring+bang, AlertTriangle:'M12 2.6Q7 11 2 20.5L22 20Q17 10 12 2.6'+bang,
  Ban:ring+'M5 5Q12 13 19 19', BarChart3:'M3 3L3.4 21L22 20.8M8 16L8.3 10M13 16L13 5M18 16L18.3 12',
  Bell:'M3 17Q6 15 5.6 11C5 1 18 1 18.5 10Q18 14 21 16.7Q12 17.4 3 17M10 20Q12 23 14 20M12 2V4',
  Box:cube, Boxes:'M12 2L17 4.7V10L12 13L7 10V5ZM7 10L2 13V19L7 22L12 19L17 22L22 19V13L17 10M2 13L7 16L12 13L17 16L22 13M7 16V22M17 16V22M12 13V19M7 5L12 8L17 5M12 8V13',
  Check:'M3 12L9 18Q15 11 21 5.7', CheckCircle2:ring+tick, Circle:ring,
  Clock:ring+'M12 6Q11.7 9 12 12L16 14',
  Code:'M7 6Q4 9 2 12L7 17M17 6L22 12L17 18M14 3L10 21',
  Component:'M12 2L16 6L12 10L8 6ZM6 8L10 12L6 16L2 12ZM18 8L22 12L18 16L14 12ZM12 14L16 18L12 22L8 18Z',
  Container:'M2 6L16 3L22 6V18L16 21L2 18ZM16 3L16 21M6 9L6.2 15M11 8L11 16M19 9L19 15',
  Copy:'M8 8Q15 7.5 21 8L20.8 21L8 21.3ZM4.5 16L2.6 16L3 3Q9 2.6 16 3V5',
  Cpu:'M5 5L19 4.7L19.3 19L5 19.4ZM9 9L15 9.2L14.8 15L9 15ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22',
  Database:'M4 6C3 1 20 1 20 6C20 11 4 11 4 6L3.7 18C4 23 20 23 20 18V6M4 12C4 17 20 17 20 12',
  Download:tray+'M12 2L12.3 15M6 10L12 15.6L18 10',Upload:tray+'M12 15L11.8 2.5M6 8L12 2L18 8',
  Droplets:'M9 5C8 9 2 13 3 17C4 24 16 23 15 16Q15 13 9 5M15 7L18 2Q26 13 18 13',
  Edit2:pen, Pencil:pen, ExternalLink:'M10 4L3 4.3L3.4 21L20 20.6L20 14M10 14L21 3M13 3L21.4 2.7L21 11',
  Eye:eye,EyeOff:eye+'M2 2L22 22',File:page,FileText:page+lines,
  GitCommitHorizontal:oval(12,12,4.7)+'M2 12L7 12.2M17 12L22 11.8',
  Grid2X2:'M3 3L10 2.8L10 10L3 10.2ZM14 3L21 3.2L20.8 10L14 10ZM3 14L10 13.8L10 21L3 21ZM14 14L21 14L21 21.2L14 21Z',
  GripVertical:[5,12,19].map(y=>dot(9,y)+dot(15,y)).join(''),
  Hammer:'M7 4Q13 1 17 5L22 10L18 14L14 10L5 22L2 19L12 8Z',
  HardDrive:'M2 14L6 5Q12 4 18 5L22 14L21.6 20L2 20.3ZM2 14Q12 13 22 14M6 17h.3M10 17h.2',
  Heart:'M12 21C9 18 1 13 2 7C3 2 9 2 12 7C16 1 22 3 22 8Q22 13 12 21Z',
  HelpCircle:ring+'M9 9C9 5 16 5 15 9Q15 11 12 12L12 13.5M12 17l.1.1',
  Home:'M2 11L12 2.5L22 11M5 9L5 21L10 21V14H14V21L19 20.7L19 9',
  Info:ring+'M12 7l.1.2M10.5 11L12 10.8L12.2 17M10 17H14',
  Key:'M13 12C10 5 17-1 21 5C24 10 19 15 13 12L4 21L2 19L5 16L7 18M8 13L10 15M17 7l.2.2',
  Layers:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17Q7 20 12 22L22 17',
  LayoutDashboard:face+'M10 3L9.7 21M3 14L10 14M10 9L21 8.7',
  ListChecks:[5,12,19].map(y=>`M2 ${y}l2 2l4-4M11 ${y}q5-.4 10 0`).join(''),
  Loader2:'M21 12C21 24 3 25 3 12Q3 3 12 3',
  Lock:'M5 10Q12 9.5 19 10L19.3 21L5 21.3ZM8 10V6C8 1 16 1 16 6V10M12 14L12.2 17',
  LogOut:'M10 3L3 3.3L3 21L10 21M9 12L22 11.8M17 7L22 12L17 17',
  Menu:'M3 5.5Q12 5 21 5.6M3 12L21 11.7M3 18Q10 18.5 21 18',
  Monitor:monitor,Moon:'M10 2C-1 5 1 22 13 21Q20 20 22 14C13 17 7 11 10 2Z',
  MoreHorizontal:[5,12,19].map(x=>dot(x,12)).join(''),
  Package:cube+'M7 5L16.5 9L16.5 13',
  Palette:'M12 2C0 2-2 20 11 22C17 22 9 14 17 15C26 16 22 2 12 2Z'+dot(7,9)+dot(12,6)+dot(17,9)+dot(6,14),
  Play:'M6 3Q14 7 21 12L6 21Q5.5 12 6 3Z',Plus:'M3 12Q12 11.6 21 12M12 3L12.2 21',
  Power:'M12 2L12.3 12M6.5 5C-3 13 7 26 17 20Q26 13 17 5',
  Puzzle:'M3 5H9C8 0 16 0 15 5H21V10C15 8 15 16 21 15V21H15C16 15 8 15 9 21H3V15C.5 16 .5 8 3 10Z',
  RefreshCw:'M3 10Q6-2 20 8M20 3L20 8.5L15 8M21 14Q18 26 4 16M4 21L4 15.5L9 16',RotateCw:spin,
  Rocket:'M6 14Q11 2 22 2Q21 14 10 18ZM9 9L4 10L2 15L6 14M15 15L14 20L9 22L10 18M3 21L6 18'+oval(15,9,1.8),
  Ruler:'M2 16L16 2L22 8L8 22ZM6 12L9 15M10 8L12 10M14 4L17 7',
  Save:'M3 3L16 2.7L21 8L21 21L3 21ZM7 3V9H15V3M7 21V14L17 13.8V21',
  Search:oval(10,10,7.3)+'M15 15Q19 18 22 22',
  Server:'M3 3L21 2.8L21 10L3 10.3ZM3 14L21 13.7L21 21L3 21.2ZM7 6.5h.3M7 17.5h.3',
  Settings:oval(12,12,3.3)+'M10 2H14L15 5L18 4L21 8L19 10L22 12L21 16L18 16L17 20L13 22L11 19L7 21L4 18L5 15L2 14L2 10L5 9L4 6L7 4L9 5Z',
  Shapes:'M12 2L17 10L7 10ZM3 14L10 13.8V21H3Z'+oval(17.5,17.5,3.6),
  Shield:'M12 2Q7 5 4 5Q2 17 12 22Q22 16 20 5Q16 5 12 2Z',
  Sliders:'M3 6L21 5.7M3 12L21 12.3M3 18L21 17.7M8 3V9M16 9V15M10 15V21',
  Sparkles:'M10 4Q11 13 19 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM19 2V8M16 5H22',
  Star:'M12 2L15.2 8.3L22 9L17 14L18.3 21L12 17.6L5.5 21L7 14L2 9L9 8Z',
  StopCircle:ring+'M9 9L15 8.8L15 15H9Z',
  Sun:oval(12,12,5)+'M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
  Terminal:'M3 5Q7 8 10 12L3 19M12 19L21 18.7',
  Trash2:'M3 6Q12 5.5 21 6M9 6V3H15V6M5 6L6 21H18L19 6M10 10L10.2 17M14 10L13.8 17',
  User:person,Users:'M2 20Q2 14 9 14Q16 14 16 20M16 4Q22 7 16 11M18 14Q22 15 22 20'+oval(9,7,3.7),
  Wrench:'M12 11Q10 3 17 2L15 7L18 10L22 7Q22 14 14 14L6 22L2 18Z',
  X:'M5 5L19 19M19 5Q11 12 5 19',XCircle:ring+cross,Zap:bolt,ZapOff:bolt+'M2 2L22 22',
  NotebookRun:'M4.6 3Q12 2.4 19 2.8Q21 2.8 20.8 5L20.5 19Q20.5 21.3 18.5 21.2L4.3 21.4ZM2 7H6.5M2 12H6.4M2 17H6.3M10.5 7.3L16.8 11.1L10.4 14.6ZM10.4 17.8H16.6',
  Tandem:'M1 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M16 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M4.5 17.5L7 11H17L19.5 17.5M9 17.5L5 10L8 7L11 10M16 17.5L12 10L15 7L18 10H20M8.8 3.6a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0M16 3.6a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0',
  TandemPrompts:'M2 2L5 5L2 8M7 7H10M2 16L5 19L2 22M7 21H10M13 8L17 12L13 16M19 15H22',
  NotebookText:face+lines+'M7 3V21M2 8H5M2 14H5M10 7H17',
  Radio:oval(12,12,2)+'M7 7Q2 12 7 17M17 7Q22 12 17 17M5 4Q-2 12 5 20M19 4Q26 12 19 20',
  BotMessageSquare:'M3 6L21 5.7L21 18H10L4 22L5 18H3ZM12 6V2M9 11V13M15 11V13',
  Brain:'M12 5C11 1 5 2 6 6Q1 7 4 12Q0 16 6 18Q9 24 12 19Q17 24 19 18Q24 15 20 12Q23 7 18 6Q17 0 12 5V19M5 12Q8 11 8 9M16 15Q17 12 20 12',
  CalendarClock:face+'M3 8L21 7.7M8 2V5M16 2V5'+oval(14,14.4,4.5)+'M14 12V15L16 16',
  Gauge:'M4 19C-3 1 27 1 20 19ZM12 15L17 9M6 13H7M12 8V9',
  Factory:'M3 21L3 10L10 6V11L16 7V11L18 3H21V21ZM7 16H9M13 16H15',
  Flame:'M10 2Q13 9 6 12L5 8C-5 29 32 25 17 6L16 11Q15 5 10 2Z',
  Workflow:'M3 3L10 2.8V10H3ZM14 14L21 13.8V21H14ZM6 10Q5 19 14 17M10 6Q19 5 17 14',
}
for(const [i,dir] of ['Right','Down','Left','Up'].entries()){
  paths['Arrow'+dir]=[arrow,'M12 3Q11.5 12 12 21M5 14L12 21L19 14','M21 12Q12 11.5 3 12M10 5L3 12L10 19','M12 21Q11.5 12 12 3M5 10L12 3L19 10'][i]
  paths['Chevron'+dir]=[chevron,'M5 8L12 16L19 8','M16 5L8 12L16 19','M5 16L12 8L19 16'][i]
}
// Give longer ruled edges the slight bow of a pen stroke. Only absolute
// straight segments are adjusted. Keep every corner and curve endpoint.
function ink(path) {
  let x = 0, y = 0, startX = 0, startY = 0, sign = 1
  return path.replace(/([a-z])([^a-z]*)/gi, (segment, command, args) => {
    const values = args.match(/-?(?:\d*\.)?\d+/g)?.map(Number) ?? []
    if (command === 'Z') {
      x = startX
      y = startY
      return segment
    }
    const a = x, b = y
    if (command !== 'V') x = command === 'H' ? values[0] : values.at(-2)
    if (command !== 'H') y = values.at(-1)
    if (command === command.toLowerCase()) {
      x += a
      y += b
    }
    if (command === 'M') {
      startX = x
      startY = y
    }
    if (!['L','H','V'].includes(command) || Math.hypot(x-a,y-b) < 5) return segment
    sign *= -1
    const cx = (a+x)/2 - sign*(y-b)*.065
    const cy = (b+y)/2 + sign*(x-a)*.065
    return `Q${+cx.toFixed(2)} ${+cy.toFixed(2)} ${x} ${y}`
  })
}

export const sketches = Object.fromEntries(Object.entries(paths).map(([name,d])=>[
  name.replace(/([a-z0-9])([A-Z])/g,'$1-$2').replace(/([a-z])([0-9])/g,'$1-$2').toLowerCase().replace('grid-2-x2','grid-2x2'), {name,d:ink(d)}
]))

export function svg(name, color) {
  const { d } = sketches[name]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>\n`
}

export function moduleSource() {
  const entries = Object.entries(sketches)
  return [
    '// Generated by brand/build_icons.mjs from brand/sketch.mjs.',
    'import { drawIcon } from "./icon"',
    ...entries.map(([, { name, d }]) => `export const ${name} = drawIcon("${name}", "${d}")`),
    'export const sketchIcons = {',
    ...entries.map(([key, { name }]) => `  "${key}": ${name},`),
    '} as const',
    'export function sketchIcon(name: string) {',
    '  return Object.prototype.hasOwnProperty.call(sketchIcons, name)',
    '    ? sketchIcons[name as keyof typeof sketchIcons] : Puzzle',
    '}',
    '',
  ].join('\n')
}
