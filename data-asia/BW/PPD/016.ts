import { Card } from "../../../interfaces"
import Set from "../PPD"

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
				tcgplayer: 604936,
				cardmarket: 568191,
			},
		},
	],
	rarity: "None",
}

export default card
