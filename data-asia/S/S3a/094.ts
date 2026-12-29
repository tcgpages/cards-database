import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "タフネスマント" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモン（「ポケモンGX」をのぞく）の最大HPは「50」大きくなる。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571919 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
