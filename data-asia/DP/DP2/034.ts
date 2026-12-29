import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "テッポウオ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "くちから みずを はっしゃして そらを とぶ えものを うちおとす ことから この なまえが ついた。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "ねらいうち" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、10ダメージ。" },
		},
		{
			name: { ja: "しびれみず" },
			damage: 20,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699028,
				tcgplayer: 605770,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699028,
				tcgplayer: 605770,
			},
		},
	],
	rarity: "Common",
	dexId: [223],
}

export default card
