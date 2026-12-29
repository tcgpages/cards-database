import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ターゲットホイッスル（フレア団ギア）" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のトラッシュからたねポケモンを1枚選び、相手のベンチに出す。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564036,
				tcgplayer: 603630,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564036 },
		},
	],
	rarity: "Uncommon",
}

export default card
