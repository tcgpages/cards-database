import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "あなぬけのヒモ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分のバトルポケモンをベンチポケモンと入れ替える。（入れ替えは相手から行う。ベンチがいないプレイヤーは入れ替えをしない。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563814,
				tcgplayer: 603745,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563814,
				tcgplayer: 603745,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
