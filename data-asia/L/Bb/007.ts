import { Card } from "../../../interfaces"
import Set from "../Bb"

const card: Card = {
	set: Set,
	name: { ja: "デュアルボール" },
	illustrator: "Takashi Yamaguchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを2回投げ、オモテの数ぶんのポケモンを、自分の山札から選び、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669891,
				tcgplayer: 609432,
			},
		},
	],
	rarity: "None",
}

export default card
