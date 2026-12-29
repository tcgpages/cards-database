import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "フシギソウ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "背中の つぼみが 膨らみだすと 甘い においが 漂いはじめる。 大輪の 花が 咲く 前触れ。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシギダネ" },

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "どくのこな" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569235,
				tcgplayer: 601391,
			},
		},
	],
	rarity: "Common",
	dexId: [2],
}

export default card
