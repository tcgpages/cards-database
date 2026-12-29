import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
		{
			name: { ja: "つのでつく" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "マッドブルGX" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×30ダメージ。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598340,
				cardmarket: 469874,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [128],
}

export default card
