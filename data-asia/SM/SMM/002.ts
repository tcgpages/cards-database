import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "サイキックゾーン" },
			effect: { ja: "このポケモンがいるかぎり、おたがいの場の超タイプの弱点を持つポケモンが、ワザのダメージを受けるとき、弱点を計算しない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほしさがし" },
			cost: ["Psychic"],
			effect: { ja: "自分の山札にあるエネルギーを1枚、自分の超ポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "スターシールドGX" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "次の相手の番、このポケモンはワザのダメージや効果を受けない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564665,
				tcgplayer: 596333,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [385],
}

export default card
