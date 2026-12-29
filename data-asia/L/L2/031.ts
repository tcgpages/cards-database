import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "グライガー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "がんめん めがけて とんでくる。 はりつかれた えものが おどろく あいだに どくばりを さしこむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんけいどく" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669031,
				tcgplayer: 608825,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669031 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669031,
				tcgplayer: 608906,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669031 },
		},
	],
	rarity: "Common",
	dexId: [207],
}

export default card
