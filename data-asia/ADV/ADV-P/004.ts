import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひばな" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613641,
				cardmarket: 570991,
			},
		},
	],
	rarity: "Promo",
	dexId: [255],
}

export default card
