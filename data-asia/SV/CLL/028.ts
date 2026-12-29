import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンだいすきクラブ" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744619,
				tcgplayer: 591936,
			},
		},
	],
	rarity: "None",
}

export default card
