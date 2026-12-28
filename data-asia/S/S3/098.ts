import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ローズタワー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の手札が3枚になるように、山札を引いてよい。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568804 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
