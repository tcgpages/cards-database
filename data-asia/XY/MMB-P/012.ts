import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "光や ショックを 嫌う。 攻撃されると 体が ふくらみ 反撃が 強力に なる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "がまんのかべ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、おたがいの場・手札・トラッシュにあるポケモン（超ポケモンはのぞく）の特性は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコダメージ" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792415,
				tcgplayer: 606424,
			},
		},
	],
	rarity: "None",
	dexId: [202],
}

export default card
