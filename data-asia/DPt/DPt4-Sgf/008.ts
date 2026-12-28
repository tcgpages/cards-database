import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "1000ぼんの うでで うちゅうを つくった ポケモンとして しんわに えがかれている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "ぐれんのほのお" },
			damage: 80,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 675989 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675989,
				tcgplayer: 609393,
			},
		},
	],
	rarity: "None",
	dexId: [493],
}

export default card
