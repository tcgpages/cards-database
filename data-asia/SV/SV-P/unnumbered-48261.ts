import { Card } from "../../../interfaces"
import Set from "../SV-P"

const card: Card = {
	set: Set,
	name: { ja: "パラダイスリゾート" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの「コダック」全員のにげるためのエネルギーは、それぞれ1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["worlds-2025"],
		},
	],
	regulationMark: "I",
	rarity: "Promo",
}

export default card
