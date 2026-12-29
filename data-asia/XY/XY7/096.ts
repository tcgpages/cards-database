import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー回収" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563608 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563608 },
		},
	],
	rarity: "Secret Rare",
}

export default card
