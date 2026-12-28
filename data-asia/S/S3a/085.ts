import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ポプラ" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "コインを2回投げ、オモテの数ぶんまで、自分の山札から好きなカードを選び、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571956 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
