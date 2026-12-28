import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "プレイヤーズセレモニー" },
	illustrator: "Kagemaru Himeno",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分の山札を2枚引いてよい。その場合、自分の番は終わる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598475,
				cardmarket: 471624,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
