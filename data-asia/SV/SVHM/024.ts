import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ダークパッチ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「基本悪エネルギー」を1枚選び、ベンチの悪ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752342,
				tcgplayer: 588771,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
