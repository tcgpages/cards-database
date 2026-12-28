import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "タウンマップ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のサイドをすべてオモテにする。（対戦が終わるまで、そのサイドはオモテのまま。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568753 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568753 },
		},
	],
	rarity: "Uncommon",
}

export default card
