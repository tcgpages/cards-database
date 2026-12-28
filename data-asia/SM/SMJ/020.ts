import { Card } from "../../../interfaces"
import Set from "../SMJ"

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
			thirdParty: { cardmarket: 564825 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
