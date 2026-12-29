import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "キリキザン" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "体中の 鋭利な 刃で 容赦なく 相手を 切り刻む。 勝つために 手段は 選ばない。" },
	stage: "Stage1",
	evolveFrom: { ja: "コマタナ" },

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 30,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761056 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [625],
}

export default card
