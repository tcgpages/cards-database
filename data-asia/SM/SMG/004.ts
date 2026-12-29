import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "フィールドブロアー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "場にある「ポケモンのどうぐ」または「スタジアム」を、2枚までトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565014 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
