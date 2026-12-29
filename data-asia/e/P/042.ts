import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「こんらん」状態にする。" },
		},
		{
			name: { ja: "パラリンク" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613702,
				cardmarket: 571232,
			},
		},
	],
	rarity: "Promo",
	dexId: [251],
}

export default card
