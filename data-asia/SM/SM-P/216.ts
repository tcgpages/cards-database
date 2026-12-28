import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "しんどう" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "セルストーム" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "リベレーションGX" },
			damage: "120×",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見て、その中にあるエネルギーの枚数×120ダメージ。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598293,
				cardmarket: 469639,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [718],
}

export default card
