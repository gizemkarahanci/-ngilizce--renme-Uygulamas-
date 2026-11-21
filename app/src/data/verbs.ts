import type { Verb } from "../types"
import irregular1 from "./verbs-irregular-1"
import irregular2 from "./verbs-irregular-2"
import regular1 from "./verbs-regular-1"
import regular2 from "./verbs-regular-2"
import regular3 from "./verbs-regular-3"
import regular4 from "./verbs-regular-4"

export const IRREGULAR: Verb[] = [...irregular1, ...irregular2]

export const REGULAR: Verb[] = [...regular1, ...regular2, ...regular3, ...regular4]
