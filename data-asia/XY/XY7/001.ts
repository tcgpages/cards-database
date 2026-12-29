import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ナゾノクサ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "別名 アルキメンデス。 夜になると ２本の 根っこで ３００メートルも 歩くという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころばす" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563513,
				tcgplayer: 603954,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563513 },
		},
	],
	rarity: "Common",
	dexId: [43],
}

export default card
