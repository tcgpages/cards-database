import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ポケドロアー+" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、同じ名前のカードと2枚同時に使ってもよい。\n1枚使ったなら、自分の山札からカードを1枚引く。\n2枚使ったなら、自分の山札の好きなカードを2枚まで選び、手札に加える。その後、山札を切る。（この効果は、2枚で1回はたらく。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690642,
				tcgplayer: 608200,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690642,
				tcgplayer: 608200,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
