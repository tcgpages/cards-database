import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴローン" },

	attacks: [
		{
			name: { ja: "リベンジロック" },
			damage: "20+",
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "いわなだれ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784354,
				tcgplayer: 612978,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784354 },
		},
	],
	rarity: "Holo Rare",
	dexId: [76],
}

export default card
