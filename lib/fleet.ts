/** Sample data for the app screens. Every total on the site is worked out from it. */
export type Stop = { name: string; time: string; sale?: number }
export type Van = {
  id: string
  area: string
  loaded: number
  sold: number
  stops: Stop[]
  /** Route on the small map (270 x 210) and on the large map (1240 x 560). */
  route: number[][]
  big: number[][]
}

const stop = (name: string, time: string, sale?: number): Stop => ({ name, time, sale })

export const fleet: Van[] = [
  {
    id: "Van 04", area: "Dubai Marina", loaded: 120, sold: 34,
    stops: [stop("Corner Grocery", "08:40", 412.5), stop("Palm Supermarket", "09:25", 868), stop("Marina Mini Mart", "10:10"), stop("Creek Cafeteria", "11:00")],
    route: [[20, 150], [70, 165], [118, 120], [175, 128], [214, 70], [250, 40]],
    big: [[60, 470], [132, 482], [170, 398], [262, 410], [292, 318], [352, 324]],
  },
  {
    id: "Van 07", area: "Deira", loaded: 150, sold: 92,
    stops: [stop("Gold Street Grocery", "08:15", 640), stop("Harbour Foods", "09:05", 1120.75), stop("Station Mini Mart", "09:50", 385.25), stop("Old Town Bakery", "10:45")],
    route: [[24, 40], [80, 60], [100, 110], [160, 96], [200, 140], [252, 150]],
    big: [[590, 70], [662, 84], [680, 160], [762, 146], [790, 222], [858, 236]],
  },
  {
    id: "Van 11", area: "Al Quoz", loaded: 96, sold: 21,
    stops: [stop("Workshop Canteen", "09:00", 297), stop("Green Leaf Market", "09:55"), stop("Al Quoz Grocery", "10:40"), stop("Sunrise Cafeteria", "11:30")],
    route: [[18, 90], [66, 96], [110, 50], [160, 62], [196, 116], [250, 100]],
    big: [[420, 480], [490, 494], [522, 404], [604, 418], [634, 498], [716, 484]],
  },
  {
    id: "Van 15", area: "Jumeirah", loaded: 110, sold: 110,
    stops: [stop("Beach Road Market", "08:00", 735), stop("Villa Mini Mart", "08:50", 510.5), stop("Coast Supermarket", "09:35", 1284), stop("Garden Grocery", "10:20", 466.25)],
    route: [[22, 168], [60, 130], [116, 140], [150, 84], [206, 88], [248, 36]],
    big: [[250, 210], [318, 222], [346, 142], [424, 156], [450, 84], [516, 72]],
  },
  {
    id: "Van 18", area: "Sharjah", loaded: 130, sold: 58,
    stops: [stop("Lagoon Grocery", "08:30", 548), stop("Canal Mini Mart", "09:20", 702.5), stop("Majlis Cafeteria", "10:05"), stop("Souq Supermarket", "10:55")],
    route: [[30, 30], [60, 84], [120, 74], [150, 130], [210, 122], [250, 170]],
    big: [[900, 66], [962, 78], [986, 160], [1066, 146], [1092, 216], [1170, 206]],
  },
]

export const stopsDone = (van: Van) => van.stops.filter((s) => s.sale).length
export const salesOf = (van: Van) => van.stops.reduce((sum, s) => sum + (s.sale ?? 0), 0)
/** Where the van is now: one point past its last finished stop. */
export const pointAt = (van: Van, points: number[][]) => points[Math.min(stopsDone(van) + 1, points.length - 1)]
export const money = (n: number) => n.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
