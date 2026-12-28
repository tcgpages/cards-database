import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "れんげきウーラオスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "かいてんげり" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "おんそくれんきゃく" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 533957,
				tcgplayer: 596136,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [892],
}

export default card
