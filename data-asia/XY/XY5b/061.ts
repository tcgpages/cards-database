import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "おいしいみずセット" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモン全員のHPを、それぞれ「20」回復する。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563815,
				tcgplayer: 603748,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563815 },
		},
	],
	rarity: "Uncommon",
}

export default card
