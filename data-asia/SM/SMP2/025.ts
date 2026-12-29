import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ヨシダ警部補" },
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手の手札を見る。自分の山札を2枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596464 },
		},
	],
	regulationMark: "C",
	rarity: "Ultra Rare",
}

export default card
