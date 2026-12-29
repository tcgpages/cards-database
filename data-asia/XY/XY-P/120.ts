import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のしたっぱ" },
	illustrator: "GAME FREAK inc.",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札を1枚選び、トラッシュする。その後、自分の山札を3枚引く。トラッシュしたカードが「マグマ団」のポケモンなら、さらに1枚引く。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602025,
				cardmarket: 553319,
			},
		},
	],
	rarity: "Promo",
}

export default card
