import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "改造ハンマー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のポケモンについている特殊エネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563833 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563833 },
		},
	],
	rarity: "Secret Rare",
}

export default card
