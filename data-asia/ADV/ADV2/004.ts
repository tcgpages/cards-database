import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "バルビート" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ポイズンノイズ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ついげき" },
			damage: "20+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手が特殊状態なら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784378,
				tcgplayer: 613578,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784378,
				tcgplayer: 613578,
			},
		},
	],
	rarity: "Rare",
	dexId: [313],
}

export default card
