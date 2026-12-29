import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "一昼夜で １００００キロの 距離を 駆けぬける 姿は 多くの 人を 魅了してきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ウォームアップ" },
			effect: { ja: "このポケモンに「燃えるスカーフ」がついているなら、このポケモンの最大HPは「100」大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのたてがみ" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570198 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [59],
}

export default card
