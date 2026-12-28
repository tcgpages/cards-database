import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "トレーナーに とても 忠実で うっかり 近づくと 激しく ほえたて 街の外に 追い払う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。このポケモンのHPをすべて回復する。" },
		},
		{
			name: { ja: "とびかかる" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567602,
				tcgplayer: 602854,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [58],
}

export default card
