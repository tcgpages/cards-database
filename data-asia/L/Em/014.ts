import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ジャッジマン" },
	illustrator: "Kouki Saitou",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、手札をすべて山札にもどし、山札を切る。その後、それぞれの山札からカードを4枚引く。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669167,
				tcgplayer: 608727,
			},
		},
	],
	rarity: "None",
}

export default card
