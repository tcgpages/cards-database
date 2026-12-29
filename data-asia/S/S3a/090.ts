import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "オニオン" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。その後、自分の手札を3枚まで選び、トラッシュする。（必ず1枚はトラッシュする。）" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571909 },
		},
	],
	regulationMark: "D",
	rarity: "Hyper rare",
}

export default card
