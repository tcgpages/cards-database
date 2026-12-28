import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "シロナの想い" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札からカードを4枚引く。前の相手の番に、自分のポケモンがきぜつしていたなら、さらに4枚引く。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617287 },
		},
	],
	rarity: "Promo",
}

export default card
