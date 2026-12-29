import { Card } from "../../../interfaces"
import Set from "../SMN"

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
			thirdParty: { cardmarket: 564755 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
