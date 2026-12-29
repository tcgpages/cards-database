import { Card } from "../../../interfaces"
import Set from "../CLF"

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
				cardmarket: 743191,
				tcgplayer: 591969,
			},
		},
	],
	rarity: "None",
}

export default card
