import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "生態系を 脅かす者を 圧倒的な 力を 以て 制圧する ジガルデの 姿。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はどうほう" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "グランドフォース" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564937,
				tcgplayer: 599275,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [718],
}

export default card
