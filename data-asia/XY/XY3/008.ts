import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "チョボマキ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "カブルモと 一緒に いるときに 電気的な刺激を 受けると お互いの 体が 進化する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564063,
				tcgplayer: 603523,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564063 },
		},
	],
	rarity: "Common",
	dexId: [616],
}

export default card
