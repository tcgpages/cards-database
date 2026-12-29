import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ポケモン図鑑" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562534,
				tcgplayer: 606146,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
