import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バトルサーチャー" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュの「サポーター」を1枚、相手プレイヤーに見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677639,
				tcgplayer: 607464,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677639 },
		},
	],
	rarity: "Uncommon",
}

export default card
