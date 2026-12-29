import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },

	attacks: [
		{
			name: { ja: "かみかくし" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "じんつうりき" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、40ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784082 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784082 },
		},
	],
	rarity: "Holo Rare",
	dexId: [275],
}

export default card
