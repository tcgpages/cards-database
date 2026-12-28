import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団の賭け" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ、自分の手札をすべて山札にもどし、山札を切る。\nジャンケンをして、勝ったプレイヤーは6枚まで、負けたプレイヤーは3枚まで、それぞれの山札からカードを引く。\n（カードを引くのは自分から。）\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699110,
				tcgplayer: 605858,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699110 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699110 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699110,
				tcgplayer: 605858,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
