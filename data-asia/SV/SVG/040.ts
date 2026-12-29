import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ナタネの活気" },
	illustrator: "Yuu Nishida",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。その後、自分の手札から草エネルギーを2枚まで選び、ベンチポケモン1匹につける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 745003,
				tcgplayer: 589036,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
