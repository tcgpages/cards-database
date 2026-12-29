import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーソウルリンク" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが「メガゲンガーEX」になっても、自分の番は終わらない。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 601960 },
		},
		{
			type: "holo",
			foil: "cracked-ice",
		},
	],
	rarity: "Promo",
}

export default card
