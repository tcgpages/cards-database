import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "妖しいカンヅメ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のポケモンを1匹選び、HPを「80」回復する。その後、そのポケモンについている超エネルギーを1個選び、トラッシュする。（超エネルギーがついていないポケモンには使えない。）",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570359 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
