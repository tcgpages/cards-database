import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "いいつりざお" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "コインを1回投げる。\nオモテなら、自分のトラッシュのポケモンを1枚、相手に見せてから、山札の上にもどす。\nウラなら、自分のトラッシュのグッズを1枚、相手に見せてから、山札の上にもどす。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669146,
				tcgplayer: 608703,
			},
		},
	],
	rarity: "None",
}

export default card
