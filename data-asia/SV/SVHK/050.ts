import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "マグマの滝壺" },
	illustrator: "ORBITALLINK Inc.",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分のトラッシュから炎エネルギーを1枚選び、自分のベンチの炎ポケモンにつけてよい。その場合、つけたポケモンにダメカンを2個のせる。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752301,
				tcgplayer: 588746,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
