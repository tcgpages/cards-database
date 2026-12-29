import { Card } from "../../../interfaces"
import Set from "../DPt2-Se"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン四" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "Basic",
	level: 53,

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "メガインパクト" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608770 },
		},
	],
	rarity: "None",
	dexId: [452],
	suffix: "SP",
}

export default card
