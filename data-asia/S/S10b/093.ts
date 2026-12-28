import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "ルアーモジュール" },
	illustrator: "ORBITALLINK Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の山札を上から3枚オモテにして、その中にあるポケモンをすべて、相手に見せて、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576699 },
		},
	],
	regulationMark: "F",
	rarity: "Secret Rare",
}

export default card
