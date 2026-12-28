import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "たつじんのおび" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけているポケモンの最大HPは「20」大きくなる。このカードをつけているポケモンが使うワザの、相手のバトルポケモンに与えるダメージは、すべて「+20」される。\nこのカードをつけているポケモンがきぜつして、相手プレイヤーがサイドをとるとき、相手プレイヤーはさらにサイドを1枚とる。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676240,
				tcgplayer: 607674,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676240 },
		},
	],
	rarity: "Uncommon",
}

export default card
