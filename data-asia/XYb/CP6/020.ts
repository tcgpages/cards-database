import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ブーバー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "火山の 火口近くで みつかった。 口から 炎をはく。 体温は １２００℃ もある。" },
	stage: "Basic",
	level: 24,

	attacks: [
		{
			name: { ja: "ほのおパンチ" },
			damage: 30,
			cost: ["Fire", "Fire"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562476,
				tcgplayer: 606121,
			},
		},
	],
	rarity: "Common",
	dexId: [126],
}

export default card
