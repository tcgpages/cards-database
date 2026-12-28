import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "ミステリーガーデン" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーは、自分の番ごとに1回、手札からエネルギーを1枚トラッシュするなら、自分の手札の枚数が、自分の場の超ポケモンの数と同じ枚数になるように、山札を引いてよい。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660166 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
