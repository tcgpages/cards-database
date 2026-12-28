import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "すごいきずぐすり" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分のポケモンを1匹選び、HPを「120」回復する。その後、そのポケモンについているエネルギーを2個選び、トラッシュする。（エネルギーが2個ついていないポケモンには使えない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568566 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
