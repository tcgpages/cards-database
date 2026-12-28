import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ジヘッド" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: { ja: "縄張りの エサを 食べつくすと ほかの 土地へ 移動する。 ２つの 頭は 仲が 悪い。" },
	stage: "Stage1",
	evolveFrom: { ja: "モノズ" },

	attacks: [
		{
			name: { ja: "ダブルアタック" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "パワーブレス" },
			damage: 80,
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562600,
				tcgplayer: 603322,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562600 },
		},
	],
	rarity: "Common",
	dexId: [634],
}

export default card
