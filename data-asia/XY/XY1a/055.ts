import { Card } from "../../../interfaces"
import Set from "../XY1a"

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
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564545,
				tcgplayer: 603133,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564545 },
		},
	],
	rarity: "Uncommon",
}

export default card
