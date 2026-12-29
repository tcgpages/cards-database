import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "もくもくスモーク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけているポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、そのポケモンがきぜつしたことで相手がとるサイドは、手札には加えず、トラッシュする。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568799 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
