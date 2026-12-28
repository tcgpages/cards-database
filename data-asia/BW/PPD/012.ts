import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "アクロママシーン" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から「プラズマエネルギー」を1枚選び、自分の「プラズマ団」のポケモンにつける。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568187 },
		},
	],
	rarity: "None",
}

export default card
