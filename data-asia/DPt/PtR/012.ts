import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "時空のゆがみ" },
	illustrator: "Shizurow",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを3回投げる。\nオモテの数ぶんのポケモンを、自分のトラッシュから選び、相手プレイヤーに見せてから、手札に加える。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676428,
				tcgplayer: 607918,
			},
		},
	],
	rarity: "None",
}

export default card
