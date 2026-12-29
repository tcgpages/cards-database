import { Card } from "../../../interfaces"
import Set from "../KK"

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
			thirdParty: {
				tcgplayer: 604719,
				cardmarket: 567501,
			},
		},
	],
	rarity: "None",
}

export default card
