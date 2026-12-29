import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "マスターボール" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。\n※このカードは、過去の同名のカードで代用できませんのでご注意ください。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604721,
				cardmarket: 567510,
			},
		},
	],
	rarity: "None",
}

export default card
