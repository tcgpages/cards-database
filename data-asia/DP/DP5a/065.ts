import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ハードマウンテン" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとに1回、自分のポケモンの炎エネルギーまたは闘エネルギーを1個選んでもよい。その場合、そのエネルギーを、自分の炎ポケモンまたは闘ポケモンにつけ替える。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698514,
				tcgplayer: 606929,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698514,
				tcgplayer: 606929,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
