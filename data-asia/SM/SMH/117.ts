import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "カルネ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、前の相手の番に、自分の妖ポケモンがきぜつしていなければ使えない。\n自分のトラッシュにある好きなカードを2枚、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564995,
				tcgplayer: 599333,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
