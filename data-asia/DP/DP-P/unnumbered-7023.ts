import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "タッチ交換！" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいのバトルプレイヤーは、それぞれ、自分のパートナーと手札をすべて交換する。\n（バトルプレイヤーは、かわらない。）\nタッグバトル専用カード" },

	variants: [{ type: "normal" }],
	rarity: "Promo",
}

export default card
