import { Card } from "../../../interfaces"
import Set from "../MBD"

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
			thirdParty: { tcgplayer: 660155 },
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
