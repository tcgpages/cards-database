import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "しあわせタマゴ" },
	illustrator: "Nobuyuki Fujimoto",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、相手のワザのダメージできぜつしてトラッシュされたとき、自分の手札が7枚になるように、自分の山札からカードを引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676239,
				tcgplayer: 607692,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676239 },
		},
	],
	rarity: "Uncommon",
}

export default card
