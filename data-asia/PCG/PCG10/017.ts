import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "オムスター" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "オムナイト" },

	attacks: [
		{
			name: { ja: "ひきもどす" },
			cost: ["Colorless"],
			effect: { ja: "相手の「進化ポケモン」全員を、それぞれ1進化ぶん退化させる。退化のためにはがした「ポケモンのカード」は、相手プレイヤーの手札にもどす。" },
		},
		{
			name: { ja: "ハイドロキャノン" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザに必要なエネルギーよりも多く水エネルギーがついているなら、多い水エネルギー×20ダメージを追加する。追加できるダメージは、水エネルギー2個ぶんまで。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765692,
				tcgplayer: 609256,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765692 },
		},
	],
	rarity: "Rare",
	dexId: [139],
}

export default card
