import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのアドバイス" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札から、相手のポケモンの数ぶんまで、カードを引く。\n（自分の手札が、このカードを含めて7枚以上なら、このカードを使うことはできない。）\nサポーターは、自分の番に1回だけ使うことができる。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュする。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765767,
				tcgplayer: 609331,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765767 },
		},
	],
	rarity: "Uncommon",
}

export default card
