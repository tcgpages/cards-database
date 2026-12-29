import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "リサイクル" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから好きなカードを1枚選び、相手に見せてから、山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570042,
				tcgplayer: 600823,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 570042 },
		},
	],
	rarity: "Uncommon",
}

export default card
