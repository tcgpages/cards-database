import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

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
			thirdParty: { cardmarket: 678439 },
		},
	],
	rarity: "None",
}

export default card
