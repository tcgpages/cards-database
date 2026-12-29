import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "サカキの計画" },
	illustrator: "Mitsuhiro Arita",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、2つの効果から1つを選んで使う。\n・自分の手札が5枚になるように、山札を引く。\n・この番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。",
	},

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602181,
				cardmarket: 552549,
			},
		},
	],
	rarity: "Promo",
}

export default card
