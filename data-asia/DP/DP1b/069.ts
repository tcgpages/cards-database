import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "サイホーン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "かたい ひふで おおわれた からだ。たいあたりで ビルも たおす。ざんねんながら あたまは わるい。" },
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "つのでつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [111],
}

export default card
