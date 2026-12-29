import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ゴツゴツメット" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571969 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
