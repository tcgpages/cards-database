import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "ともだちてちょう" },
	illustrator: "PLANETA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからサポートを2枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564291,
				tcgplayer: 605088,
			},
		},
	],
	rarity: "None",
}

export default card
