import { Card } from "../../../interfaces"
import Set from "../DP1b"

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
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
}

export default card
