import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "右手と 左手で ２種類の 毒を 使いわけて 攻撃する。 香りが 強いほど 元気だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "いあいぎり" },
			damage: 20,
			cost: ["Grass", "Grass"],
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
				cardmarket: 564311,
				tcgplayer: 603395,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564311 },
		},
	],
	rarity: "Common",
	dexId: [315],
}

export default card
