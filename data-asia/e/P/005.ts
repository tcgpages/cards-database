import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ヨーギラス" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをさがす" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ふみつけ、" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613713,
				cardmarket: 571186,
			},
		},
	],
	rarity: "Promo",
	dexId: [246],
}

export default card
