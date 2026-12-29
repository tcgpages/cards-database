import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ダークパッチ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「基本悪エネルギー」を1枚選び、ベンチの悪ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604790,
				cardmarket: 568227,
			},
		},
	],
	rarity: "None",
}

export default card
