import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "エアームドFB" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "ぎんいろのはね" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "次の相手の番、相手プレイヤーは、手札から「たねポケモン」をベンチに出すとき、そのポケモンにダメージカウンターを2個のせる。" },
		},
		{
			name: { ja: "メタルMAX" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の鋼エネルギーをすべてトラッシュし、トラッシュしたエネルギーの枚数ぶんコインを投げ、オモテ×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677617,
				tcgplayer: 607394,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677617,
				tcgplayer: 607394,
			},
		},
	],
	rarity: "Common",
	dexId: [227],
	suffix: "SP",
}

export default card
