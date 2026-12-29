import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "ポケモン通信" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札にあるポケモンを1枚、相手に見せてから、山札にもどす。その後、自分の山札にあるポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524920,
				tcgplayer: 596096,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
