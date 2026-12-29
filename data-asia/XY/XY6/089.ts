import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ミツル" },
	illustrator: "Emi Ando",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の場のポケモン1匹（「ポケモンEX」をのぞく）から進化するカードを、自分の山札から1枚選び、そのポケモンにのせて進化させる。そして山札を切る。（最初の自分の番や、出したばかりのポケモンにも使える。）",
	},

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563698 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563698 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
