import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "バトルロードスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "プレイヤーは、それぞれ、自分の番の終わりに、自分の手札が8枚以上なら、7枚になるまで手札のカードをトラッシュ。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
		},
	],
	rarity: "Promo",
}

export default card
