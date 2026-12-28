import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ポケモン図鑑HANDY910is" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札のカードを上から2枚見て、どちらか1枚を手札に加える。その後、残りの1枚を、山札の一番下にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678495 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678495,
				tcgplayer: 609039,
			},
		},
	],
	rarity: "None",
}

export default card
