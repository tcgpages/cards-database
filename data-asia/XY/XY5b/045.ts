import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "シザリガー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "好戦的な ポケモンで 自分の 縄張りから あらゆる ポケモンを ハサミで つまんで 投げ飛ばすぞ！" },
	stage: "Stage1",
	evolveFrom: { ja: "ヘイガニ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あらぶるハサミ" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	attacks: [
		{
			name: { ja: "クラブハンマー" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563799,
				tcgplayer: 603737,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563799,
				tcgplayer: 603737,
			},
		},
	],
	rarity: "Rare",
	dexId: [342],
}

export default card
