import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ズルズキン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "脱皮した 皮を ずりあげて ダメージを 減らしつつ キック！ とさかが 大きいほど 偉そうだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズルッグ" },

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ヘッドマシンガン" },
			damage: "50×",
			cost: ["Darkness", "Darkness"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564118,
				tcgplayer: 603519,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564118 },
		},
	],
	rarity: "Common",
	dexId: [560],
}

export default card
