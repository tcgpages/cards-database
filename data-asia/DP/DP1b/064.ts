import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ドラピオン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "りょううでの ツメは じどうしゃを スクラップにする はかいりょく。ツメの さきから どくを だす。" },
	stage: "Stage1",
	evolveFrom: { ja: "スコルピ" },
	level: 41,

	attacks: [
		{
			name: { ja: "ふみつけ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "どくのツメ" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [452],
}

export default card
