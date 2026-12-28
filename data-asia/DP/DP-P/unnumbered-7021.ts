import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンパルシティ" },
	illustrator: "Masakazu Fukuda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとに1回、自分の山札のカードを上から7枚見てよい。その場合、その中の「たねポケモン」を好きなだけ選び、自分のベンチに出す。その後、山札を切る。\n（ベンチに空きがないプレイヤーは、この効果を使えない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 617275 },
		},
	],
	rarity: "Promo",
}

export default card
