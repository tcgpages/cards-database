import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "スパイクタウン" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番に、自分のバトルポケモンがベンチにもどるたび、ベンチにもどったポケモンにダメカンを2個のせる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568803 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
