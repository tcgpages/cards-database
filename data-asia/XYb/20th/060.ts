import { Card } from "../../../interfaces"
import Set from "../20th"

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
			thirdParty: {
				cardmarket: 563091,
				tcgplayer: 605232,
			},
		},
	],
	rarity: "None",
}

export default card
