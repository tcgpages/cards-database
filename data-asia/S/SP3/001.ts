import { Card } from "../../../interfaces"
import Set from "../SP3"

const card: Card = {
	set: Set,
	name: { ja: "はくばバドレックスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ふぶき" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "フロストスタンプ" },
			damage: 140,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 557962,
				tcgplayer: 593955,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [898],
}

export default card
