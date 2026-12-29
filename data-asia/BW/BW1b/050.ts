import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "なんでもなおし" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンの特殊状態を、すべて回復する。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569984,
				tcgplayer: 600855,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569984,
				tcgplayer: 600855,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
