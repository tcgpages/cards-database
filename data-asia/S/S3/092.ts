import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "タフネスマント" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモン（「ポケモンGX」をのぞく）の最大HPは「50」大きくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568798 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
