import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ロトムじてんしゃ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードを使ったら、自分の番は終わる。\n自分の手札が6枚になるように、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568568 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
