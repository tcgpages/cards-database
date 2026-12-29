import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "悪エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "悪 エネルギー1個ぶんとしてはたらく。  このカードをつけている 悪 ポケモンの、バトルポケモンに与えるワザのダメージは、すべて「+10」される。 \n悪 ポケモンについていないなら、この効果はない。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617302 },
		},
	],
	rarity: "Promo",
}

export default card
