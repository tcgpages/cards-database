import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リーフスライス" },
			damage: "20×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、「おもて」の数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613701,
				cardmarket: 571187,
			},
		},
	],
	rarity: "Promo",
	dexId: [251],
}

export default card
