import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "じゅもんのような なきごえだが まれに あいてを しあわせにする こうかも ひめていると いう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムウマ" },
	level: 40,

	attacks: [
		{
			name: { ja: "いちゃもん" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "相手のワザを1つ選ぶ。次の相手の番、その相手は、そのワザを使えない。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678504 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678504 },
		},
	],
	rarity: "None",
	dexId: [429],
}

export default card
