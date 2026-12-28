import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ビッグパラソル" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンがバトル場にいるかぎり、自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果は、なくならない。）" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570360 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
