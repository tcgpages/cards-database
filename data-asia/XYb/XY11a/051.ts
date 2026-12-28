import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "欲張りダイス" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、ウラになっている自分のサイドからこのカードをとったとき、手札に加える前に使う。\nコインを1回投げオモテなら、さらにサイドを1枚とる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562669,
				tcgplayer: 603225,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562669 },
		},
	],
	rarity: "Uncommon",
}

export default card
