import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "1000ぼんの うでで うちゅうを つくった ポケモンとして しんわに えがかれている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "ライトニングターン" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 675967 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675967,
				tcgplayer: 609405,
			},
		},
	],
	rarity: "None",
	dexId: [493],
}

export default card
