import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "チャンピオンズフェスティバル" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "自分の場にポケモンが6匹いるプレイヤーは、自分の番ごとに1回、自分のポケモン全員のHPを、それぞれ「10」回復してよい。" },

	variants: [
		{
			type: "normal",
			stamp: ["worlds-2022"],
		},
	],
	regulationMark: "F",
	rarity: "Promo",
}

export default card
