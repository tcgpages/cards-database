import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "ミズキの検索" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札を1枚、山札にもどす。\n自分の山札のポケモンを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\n（自分の手札がこのカード1枚だけなら、このカードは使えない。）\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617285 },
		},
	],
	rarity: "Promo",
}

export default card
