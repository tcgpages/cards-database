import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },
	level: 44,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "アクアリサイクル" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュの水エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "シンクロゲイン" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分と相手のエネルギーの数が同じなら、自分のダメージカウンターを4個とる。" },
		},
		{
			name: { ja: "だいかいてん" },
			damage: 40,
			cost: ["Water"],
			effect: { ja: "次の自分の番、自分はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678093,
				tcgplayer: 607216,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678093,
				tcgplayer: 607216,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [121],
}

export default card
