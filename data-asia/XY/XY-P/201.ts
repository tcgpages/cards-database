import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "シンカソーダ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の場のポケモン1匹から進化するカードを、自分の山札から1枚選び、そのポケモンにのせて進化させる。そして山札を切る。（最初の自分の番と、この番出したばかりのポケモンには使えない。）",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 553713 },
		},
	],
	rarity: "Promo",
}

export default card
