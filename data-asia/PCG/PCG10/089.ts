import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "マスターボール" },
	illustrator: "Keiji Kinebuchi",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札の上からカードを7枚見て、「ポケモンのカード」を1枚選び出し、相手プレイヤーに見せてから、手札に加える。その後、その山札を切る。\n※このカードは、ACE SPEC（エーススペック）の同名のカードで代用できませんのでご注意ください。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765764,
				tcgplayer: 609328,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765764 },
		},
	],
	rarity: "Uncommon",
}

export default card
