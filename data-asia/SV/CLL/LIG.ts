import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "基本雷エネルギー" },
	category: "Energy",
	energyType: "Normal",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744624,
				tcgplayer: 591942,
			},
		},
	],
	rarity: "None",
}

export default card
