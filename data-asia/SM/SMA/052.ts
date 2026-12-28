import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "どくバリ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをどくにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565204 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
