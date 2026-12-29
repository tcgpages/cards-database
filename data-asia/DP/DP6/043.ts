import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "からみつく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ちょくげきだん" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690602,
				tcgplayer: 608134,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690602,
				tcgplayer: 608134,
			},
		},
	],
	rarity: "Common",
	dexId: [425],
}

export default card
