import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "インテレオンV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 40,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "アクアバレット" },
			damage: 120,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564262,
				tcgplayer: 593936,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [818],
}

export default card
