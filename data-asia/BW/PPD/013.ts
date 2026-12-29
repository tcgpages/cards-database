import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "どくさいみん光線" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のバトルポケモンをどくにする。コインを1回投げオモテなら、さらにそのポケモンをねむりにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568188 },
		},
	],
	rarity: "None",
}

export default card
