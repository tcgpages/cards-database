import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ハンサムの捜査" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "相手の手札を見る。\n自分または相手のどちらかを選び、選ばれたプレイヤーは、手札をすべて山札にもどし、山札を切る。その後、選ばれたプレイヤーは、山札からカードを5枚まで引く。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678693,
				tcgplayer: 607100,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678693,
				tcgplayer: 607100,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
