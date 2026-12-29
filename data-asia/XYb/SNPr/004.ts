import { Card } from "../../../interfaces"
import Set from "../SNPr"

const card: Card = {
	set: Set,
	name: { ja: "マッギョ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "海辺の 泥に 埋まって 獲物を 待ち構える。 獲物が 触ったとき 電気を 出して しびれさせるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リベンジ" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、80ダメージを追加。" },
		},
		{
			name: { ja: "サンダーブラスト" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563267,
				tcgplayer: 606555,
			},
		},
	],
	rarity: "None",
	dexId: [618],
}

export default card
