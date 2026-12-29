import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "１日 １個だけ 木の実を 食べる。 空腹に 耐えることで 心が 研ぎ澄まされていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563868,
				tcgplayer: 603682,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563868,
				tcgplayer: 603682,
			},
		},
	],
	rarity: "Common",
	dexId: [307],
}

export default card
