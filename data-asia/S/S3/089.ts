import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "おうえんYホーン" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568795 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
