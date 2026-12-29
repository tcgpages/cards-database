import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー回収" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュにある基本エネルギーを2枚、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561360,
				tcgplayer: 598648,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
