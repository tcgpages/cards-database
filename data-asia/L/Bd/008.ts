import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "ふっかつそう" },
	illustrator: "Hideaki Hakozaki",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のポケモン1匹のHPを「60」回復し、そのポケモンの特殊状態をすべて回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669882,
				tcgplayer: 609453,
			},
		},
	],
	rarity: "None",
}

export default card
