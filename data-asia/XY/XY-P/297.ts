import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "スズキサン" },
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "「とりかえっこプリーズ」のサビを歌って踊る。その後、自分の手札から好きなポケモンを1枚選び、バトルポケモンととりかえっこする。（ついているカード・ダメカン・特殊状態・効果などは、すべて引きつぐ。）\n(このカードは、公式大会では使えない。)",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602201,
				cardmarket: 552584,
			},
		},
	],
	rarity: "Promo",
}

export default card
