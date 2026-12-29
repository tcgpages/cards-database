import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "すごく 強靭な 肉体なので パワーセーブ ベルトを つけて 強さを 制御している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },

	attacks: [
		{
			name: { ja: "せいけんづき" },
			damage: 40,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792421,
				tcgplayer: 606415,
			},
		},
	],
	rarity: "None",
	dexId: [67],
}

export default card
