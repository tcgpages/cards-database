import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ファイティングタッチ" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。自分のバトルポケモンについている闘エネルギーをすべて、このポケモンにつけ替える。つけ替えた場合、このポケモンを自分のバトルポケモンと入れ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "クラッシュパンチ" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "かいりきバスター" },
			damage: "100+",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "ダメカンがのっている自分のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668830,
				tcgplayer: 608421,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668830 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668830 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668830 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [68],
	suffix: "Prime",
}

export default card
