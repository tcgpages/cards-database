import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "アイリスの闘志" },
	illustrator: "yuu",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n自分の手札が6枚になるように、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660163 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
