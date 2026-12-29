import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "鋼エネルギー" },
	illustrator: "Takumi Akabane",
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "鋼 エネルギー1個ぶんとしてはたらく。  このカードをつけている 鋼 ポケモンが受けるワザのダメージは、「-10」される。 \n鋼 ポケモンについていないなら、この効果はない。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["gym-challenge"],
		},
	],
	rarity: "Promo",
}

export default card
