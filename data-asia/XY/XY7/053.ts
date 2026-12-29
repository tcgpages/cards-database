import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Fairy"],

	description: { ja: "サイコパワーを 操り まわりの 空間を ねじ曲げる ことで 未来を 見通す ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },

	attacks: [
		{
			name: { ja: "めいそう" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "マジカルショット" },
			damage: 50,
			cost: ["Fairy", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563565,
				tcgplayer: 603938,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563565,
				tcgplayer: 603938,
			},
		},
	],
	rarity: "Common",
	dexId: [281],
}

export default card
