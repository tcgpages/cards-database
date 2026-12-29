import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "アカギの先制" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "コインを2回投げる。\n1回でもオモテなら、相手の手札を見て、オモテの数ぶんのカードを選ぶ。その後、選んだカードを好きな順番にして、相手の山札の下にもどす。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677641,
				tcgplayer: 607447,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677641 },
		},
	],
	rarity: "Uncommon",
}

export default card
