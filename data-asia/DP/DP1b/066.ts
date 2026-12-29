import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "ゴーリキーの そこしれない パワーは とても きけんなので ちからを せいぎょする ベルトを まいている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },
	level: 39,

	attacks: [
		{
			name: { ja: "からてチョップ" },
			damage: "40-",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは、自分のダメージカウンター×10ダメージぶん、小さくなる。" },
		},
		{
			name: { ja: "ちきゅうなげ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [67],
}

export default card
