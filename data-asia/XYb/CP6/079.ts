import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "メンテナンス" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札を2枚選び、山札にもどす。そして山札を切る。その後、自分の山札を1枚引く。（自分の手札を2枚もどせないなら、このカードは使えない。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562535,
				tcgplayer: 606124,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
