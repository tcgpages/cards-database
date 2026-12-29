import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "エンペルト" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "クチバシから のびている 3ぼんのツノは つよさの しょうちょう。リーダーが いちばん おおきい。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポッタイシ" },
	level: 42,

	attacks: [
		{
			name: { ja: "こおりのやいば" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、40ダメージ。" },
		},
		{
			name: { ja: "アクアジェット" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [395],
}

export default card
