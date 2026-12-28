import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "シビルドン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "吸盤に なっている 口で はりついて キバを 刺しこみ 強力な 電気を 流す。" },
	stage: "Stage2",
	evolveFrom: { ja: "シビビール" },

	attacks: [
		{
			name: { ja: "クラッシュバーン" },
			damage: "30×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の場のポケモンについているエネルギーを好きなだけトラッシュし、トラッシュしたエネルギーの枚数×30ダメージ。" },
		},
		{
			name: { ja: "いなずまのあらし" },
			damage: "50×",
			cost: ["Lightning", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567537,
				tcgplayer: 602723,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567537,
				tcgplayer: 602723,
			},
		},
	],
	rarity: "Rare",
	dexId: [604],
}

export default card
