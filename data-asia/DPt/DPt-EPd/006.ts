import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "きたえられた ルカリオは はどうを つかい １キロさきに だれがいるのか どんなきもちか さえも わかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	level: 42,

	attacks: [
		{
			name: { ja: "はどうだん" },
			damage: 30,
			cost: ["Metal"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "ともだちのわ" },
			damage: "20+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678490 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678490,
				tcgplayer: 609034,
			},
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
