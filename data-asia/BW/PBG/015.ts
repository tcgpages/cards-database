import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "プラズマフリゲート" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "「プラズマエネルギー」がついているおたがいのポケモン全員の弱点は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604983,
				cardmarket: 567989,
			},
		},
	],
	rarity: "None",
}

export default card
