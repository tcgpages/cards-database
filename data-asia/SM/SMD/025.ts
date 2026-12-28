import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "サトシのゆうじょう" },
	illustrator: "Tomiyasu Daiki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。自分の場に「サトシのピカチュウGX」がいるなら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561368,
				tcgplayer: 598655,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
