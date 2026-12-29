import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ズルズキン" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "脱皮した 皮を ずりあげて ダメージを 減らしつつ キック！ とさかが 大きいほど 偉そうだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズルッグ" },

	attacks: [
		{
			name: { ja: "ダブルスピン" },
			damage: "60×",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567935 },
		},
	],
	rarity: "None",
	dexId: [560],
}

export default card
