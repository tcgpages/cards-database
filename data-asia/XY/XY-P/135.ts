import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヘビーブーツ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけているポケモンのにげるために必要なエネルギーの数が「3」以上なら、そのポケモンの最大HPは「20」大きくなり、こんらんにならない。（受けているこんらんは回復する。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602040,
				cardmarket: 553394,
			},
		},
	],
	rarity: "Promo",
}

export default card
