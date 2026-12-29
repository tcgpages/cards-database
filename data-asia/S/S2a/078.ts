import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンブリーダーの育成" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の場のポケモンを2匹まで選び、そのポケモンから進化するカードを、自分の山札からそれぞれ1枚選び、それぞれにのせて進化させる。そして山札を切る。（最初の自分の番や、出したばかりのポケモンには使えない。）",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570352 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
}

export default card
