import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "メノクラゲ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "海の 浅い ところを 漂う。 釣り人が 間違って 釣り上げ 刺されることが 多いと 聞く。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）回復" },
			effect: { ja: "このポケモンのHPが回復するとき、その回復する量は2倍になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563795 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563795 },
		},
	],
	rarity: "Common",
	dexId: [72],
}

export default card
