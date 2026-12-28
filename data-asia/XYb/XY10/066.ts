import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "化石採掘キット" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「かいの化石 オムナイト」「こうらの化石 カブト」「ひみつのコハク プテラ」を合計2枚選び、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563008,
				tcgplayer: 602950,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563008 },
		},
	],
	rarity: "Uncommon",
}

export default card
