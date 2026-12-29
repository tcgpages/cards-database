import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "セイボリー" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。その後、相手は相手自身のベンチポケモンが3匹になるまで、ポケモンをトラッシュする。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570456 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
}

export default card
