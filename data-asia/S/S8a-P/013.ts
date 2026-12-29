import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団の幹部" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の手札をすべて山札にもどし、その山札を切る。その後、それぞれ、自分の山札から、自分のサイドの枚数ぶんまで、カードを引く。(カードを引くのは自分から。)\nサポーターは、自分の番に1回だけ使うことができる。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュする。",
	},

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594626 },
		},
	],
	rarity: "Classic Collection",
}

export default card
