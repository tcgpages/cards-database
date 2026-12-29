import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ツールスクラッパー" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいの場のポケモンについている「ポケモンのどうぐ」を2枚まで選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482159,
				tcgplayer: 595000,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
