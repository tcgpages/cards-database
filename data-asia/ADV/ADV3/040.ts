import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },

	attacks: [
		{
			name: { ja: "クイックチャージ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドラゴンスパーク" },
			cost: ["Grass", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員に、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784360,
				tcgplayer: 612995,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784360,
				tcgplayer: 612995,
			},
		},
	],
	rarity: "Rare",
	dexId: [329],
}

export default card
