import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオV" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "はどうだん" },
			damage: 40,
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ビートスマッシュ" },
			damage: 180,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ビートスマッシュ」が使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481944,
				tcgplayer: 594957,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [448],
}

export default card
