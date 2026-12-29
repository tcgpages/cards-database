import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "スクールボーイ" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。相手のサイドの残り枚数が5枚・3枚・1枚なら、さらに2枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569490 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
}

export default card
