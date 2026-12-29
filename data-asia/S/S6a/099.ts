import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "ぐんぐんシェイク" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードを使ったら、自分の番は終わる。\n自分の場のポケモン1匹から進化するカードを、自分の山札から1枚選び、そのポケモンにのせて進化させる。そして山札を切る。（最初の自分の番や、出したばかりのポケモンにも使える。）",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570561 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
}

export default card
