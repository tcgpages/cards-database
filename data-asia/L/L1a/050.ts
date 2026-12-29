import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "せなかの つばさに つきのひかりを あつめることで くうちゅうに うかぶことが できるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちいさくなる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "ビンタ" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669964,
				tcgplayer: 608052,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669964,
				tcgplayer: 608149,
			},
		},
	],
	rarity: "Common",
	dexId: [35],
}

export default card
