import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "活力の壺" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「いちげきエネルギー」を2枚まで選び、相手に見せて、山札にもどして切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564245,
				tcgplayer: 593919,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
