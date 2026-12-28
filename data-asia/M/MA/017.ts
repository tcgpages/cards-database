import { Card } from "../../../interfaces"
import Set from "../MA"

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
			thirdParty: { tcgplayer: 737254 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
