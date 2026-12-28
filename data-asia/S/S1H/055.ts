import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "オボンのみ" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "おたがいの番の終わりに、このカードをつけているポケモンにダメカンが3個以上のっているなら、そのポケモンのHPを「30」回復する。その後、このカードをトラッシュする。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568495 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
