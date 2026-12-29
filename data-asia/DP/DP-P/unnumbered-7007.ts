import { Card } from "../../../interfaces"
import Set from "../DP-P"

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
			foil: "cosmos",
			thirdParty: { tcgplayer: 617293 },
		},
	],
	rarity: "Promo",
}

export default card
