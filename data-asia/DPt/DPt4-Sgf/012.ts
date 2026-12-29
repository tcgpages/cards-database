import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Shin-ichi Yoshikawa",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモン1匹から、ダメージカウンターを2個とる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675993 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 675993 },
		},
	],
	rarity: "None",
}

export default card
