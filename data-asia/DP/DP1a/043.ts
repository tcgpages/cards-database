import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "レントラー" },
	illustrator: "Mikiko Takeda",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "あらゆるものを とうししてしまう めを もつ。ものかげに かくれた えものを みつけて とらえる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },
	level: 48,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "がんこう" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手の手札を見る。相手のベンチに空きがあれば、その中の「たねポケモン」を1枚、ベンチに出す。その後、そのポケモンをバトルポケモンと入れ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ライトニングスター" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Lightning", "Lightning"],
			effect: { ja: "自分の雷エネルギーをすべて、自分のベンチポケモン1匹につけ替える。（自分のベンチポケモンがいないなら、この効果はなくなる。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [405],
}

export default card
