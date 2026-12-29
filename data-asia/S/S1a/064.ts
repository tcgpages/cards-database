import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "燃えるスカーフ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている炎ポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをやけどにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570247 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
