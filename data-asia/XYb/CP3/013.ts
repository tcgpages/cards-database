import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "お気に入りの ドレッサーや クッションに かこまれていると まるで お姫様みたい!?" },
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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563128,
				tcgplayer: 605482,
			},
		},
	],
	rarity: "Common",
	dexId: [202],
}

export default card
