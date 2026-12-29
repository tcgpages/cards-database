import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー回収" },
	illustrator: "Kent Kanetsuna",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570038,
				tcgplayer: 600803,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 570038 },
		},
	],
	rarity: "Uncommon",
}

export default card
