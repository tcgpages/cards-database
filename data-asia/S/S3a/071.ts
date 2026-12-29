import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "オニオン" },
	illustrator: "take",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。その後、自分の手札を3枚まで選び、トラッシュする。（必ず1枚はトラッシュする。）" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571907 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
