import { Card } from "../../../interfaces"
import Set from "../SP4"

const card: Card = {
	set: Set,
	name: { ja: "サンダースVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 300,
	types: ["Lightning"],
	stage: "VMAX",
	evolveFrom: { ja: "サンダースV" },

	attacks: [
		{
			name: { ja: "ダイジンライ" },
			damage: 100,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "ダメカンがのっている相手のベンチポケモン1匹にも、100ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564179,
				tcgplayer: 594232,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [135],
}

export default card
