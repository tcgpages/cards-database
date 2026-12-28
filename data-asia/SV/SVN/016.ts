import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "なかよしポフィン" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から、HPが「70」以下のたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807558,
				tcgplayer: 632796,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
