import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "トウキ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から「れんげき」のたねポケモンを3枚まで選び、ベンチに出す。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570457 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
}

export default card
