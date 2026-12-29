import { Card } from "../../../interfaces"
import Set from "../CLK"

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
				cardmarket: 744653,
				tcgplayer: 591902,
			},
		},
	],
	rarity: "None",
}

export default card
