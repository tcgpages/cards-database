import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "英雄のメダル" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけている「ポケモンVMAX」の最大HPは「100」小さくなり、そのポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、とられるサイドは1枚少なくなる。（このカードを手札からつけるとき、そのポケモンがきぜつするなら、つけられない。）",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571942 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
