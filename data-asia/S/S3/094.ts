import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "とりつかい" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。その後、自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568800 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
