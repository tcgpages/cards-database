import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エコアーム" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「ポケモンのどうぐ」を3枚選び、相手に見せてから、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 602115,
				cardmarket: 553768,
			},
		},
	],
	rarity: "Promo",
}

export default card
