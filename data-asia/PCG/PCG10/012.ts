import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおでこがす" },
			damage: 10,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765687,
				tcgplayer: 609251,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765687 },
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
