import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "ダイケンキ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "前脚の よろいの 一部が 大きな 剣に なっている。 ほえる だけで 敵を 威圧する。" },
	stage: "Stage2",
	evolveFrom: { ja: "フタチマル" },

	attacks: [
		{
			name: { ja: "ロングスピア" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "なみのり" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 569870 },
		},
	],
	rarity: "None",
	dexId: [503],
}

export default card
