import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンリバース" },
	illustrator: "Hideaki Hakozaki",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669911,
				tcgplayer: 609442,
			},
		},
	],
	rarity: "None",
}

export default card
