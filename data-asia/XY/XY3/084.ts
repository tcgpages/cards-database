import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "メンテナンス" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札を2枚選び、山札にもどす。そして山札を切る。その後、自分の山札を1枚引く。（自分の手札を2枚もどせないなら、このカードは使えない。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564139,
				tcgplayer: 603502,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564139 },
		},
	],
	rarity: "Uncommon",
}

export default card
