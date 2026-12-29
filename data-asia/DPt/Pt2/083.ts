import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンコンテスト会場" },
	illustrator: "Makoto Imai",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとにコインを1回投げてよい。オモテなら、自分の山札の「たねポケモン」を1枚、ベンチに出す。その場合、のぞむなら、自分の山札の「ポケモンのどうぐ」を1枚、出したポケモンにつけてよい。山札を見たなら、山札を切る。（ベンチに空きがないプレイヤーは、この効果を使えない。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678163,
				tcgplayer: 607212,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678163,
				tcgplayer: 607212,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
