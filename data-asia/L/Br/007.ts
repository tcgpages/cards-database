import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "プラスパワー" },
	illustrator: "Takashi Yamaguchi",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、自分のポケモンにつけて使い、つけた番の終わりにトラッシュ。\nこのカードをつけているポケモンが使うワザの、バトルポケモンへのダメージは「+10」される。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669910,
				tcgplayer: 609440,
			},
		},
	],
	rarity: "None",
}

export default card
