import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヨルノズクBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "BREAK",
	evolveFrom: { ja: "ヨルノズク" },

	attacks: [
		{
			name: { ja: "ナイトスキャン" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見て、その中のトレーナーズの枚数×30ダメージを追加。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602120,
				cardmarket: 553793,
			},
		},
	],
	rarity: "Promo",
	dexId: [164],
}

export default card
