import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "びっくりメガホン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手の場のポケモンについている「ポケモンのどうぐ」をすべてトラッシュする。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562785,
				tcgplayer: 605603,
			},
		},
	],
	rarity: "None",
}

export default card
