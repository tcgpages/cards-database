import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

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
			thirdParty: {
				cardmarket: 678470,
				tcgplayer: 608967,
			},
		},
	],
	rarity: "None",
}

export default card
