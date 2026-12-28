import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ヨガの しゅぎょうによって だい6かんが はったつした。 ゆうがに おどるような みのこなし。" },
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },
	level: 42,

	attacks: [
		{
			name: { ja: "はっけい" },
			cost: ["Fighting"],
			effect: { ja: "自分のダメージカウンターと同じ数のダメージカウンターを、相手のポケモン1匹にのせる。" },
		},
		{
			name: { ja: "スピニングキック" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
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
	dexId: [308],
}

export default card
