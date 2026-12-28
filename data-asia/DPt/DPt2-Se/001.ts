import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム四" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",
	level: 49,

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "はかいのいちげき" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608761 },
		},
	],
	rarity: "None",
	dexId: [212],
	suffix: "SP",
}

export default card
