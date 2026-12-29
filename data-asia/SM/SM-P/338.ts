import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "名探偵ピカチュウ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "ウンチクを 語るのが 好き。 表情 豊かで おっさん みたいな ピカチュウ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐる" },
			cost: ["Lightning"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "ふいをつく" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598415,
				cardmarket: 471024,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [25],
}

export default card
