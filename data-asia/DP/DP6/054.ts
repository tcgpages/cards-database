import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ウリムー" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "こごえるいき" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。ウラなら、相手をねむりにする。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げウラなら、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690613,
				tcgplayer: 608227,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690613,
				tcgplayer: 608227,
			},
		},
	],
	rarity: "Common",
	dexId: [220],
}

export default card
