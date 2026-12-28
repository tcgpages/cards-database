import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "そっくりベル" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から、自分のトラッシュにあるポケモンと同じ名前のポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570338 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
