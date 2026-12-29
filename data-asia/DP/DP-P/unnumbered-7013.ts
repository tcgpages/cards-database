import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "チャンピオンズリーグ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "「チャンピオンズリーグ」は、チャンピオンズリーガーのみ使うことができる。\nチャンピオンズリーガーは、自分の手札を、相手プレイヤーに見せながら対戦する。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
		},
	],
	rarity: "Promo",
}

export default card
