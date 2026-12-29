import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "なんでもなおし" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンの特殊状態を、すべて回復する。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562532,
				tcgplayer: 606106,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
