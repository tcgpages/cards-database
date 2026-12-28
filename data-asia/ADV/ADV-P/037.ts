import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ハルカのアチャモ" },
	illustrator: "2003 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613619,
				cardmarket: 571024,
			},
		},
	],
	rarity: "Promo",
	dexId: [255],
}

export default card
