import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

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
				cardmarket: 752275,
				tcgplayer: 588719,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
