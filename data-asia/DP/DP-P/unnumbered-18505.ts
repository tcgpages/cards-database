import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "バクのトレーニング" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札からカードを2枚引く。自分のポケモンがワザを使うとき、このカードが自分のバトル場の横にあるなら、自分のバトルポケモンの、バトルポケモンに与えるワザのダメージは、すべて「+10」される。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617286 },
		},
	],
	rarity: "Promo",
}

export default card
