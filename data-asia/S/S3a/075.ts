import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ストーン闘エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、闘エネルギー1個ぶんとしてはたらく。\nこのカードをつけている闘ポケモンが、相手のポケモンから受けるワザのダメージは「-20」される。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571975 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
