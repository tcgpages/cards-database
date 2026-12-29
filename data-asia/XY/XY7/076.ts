import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "エリートトレーナー" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、自分のサイドの残り枚数が、相手のサイドの残り枚数より多いときにしか使えない。\nおたがいのプレイヤーは、それぞれ、手札をすべて山札にもどし、山札を切る。その後、自分は6枚、相手は3枚、山札を引く。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563588,
				tcgplayer: 603898,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563588 },
		},
	],
	rarity: "Uncommon",
}

export default card
