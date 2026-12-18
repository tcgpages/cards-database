import type { Set, variant_detailed } from '../interfaces'

export interface SetWithReverseFoil extends Set {
	reverseFoil?: variant_detailed['foil'] | 'firework'
}

export type PrintedVariant = Omit<variant_detailed, 'foil'> & {
	foil?: SetWithReverseFoil['reverseFoil']
}
