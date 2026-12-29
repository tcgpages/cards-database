import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ブレンドエネルギー 水雷闘鋼" },
	illustrator: "5ban Graphics",
	category: "Energy",
	energyType: "Special",

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569124,
				tcgplayer: 601530,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569124,
				tcgplayer: 601530,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
