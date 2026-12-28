import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "ヒドイデ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "頭に ある 毒トゲで 獲物を ズブリ。 弱ったところを １０本の 触手で 捕らえ 止めを 刺す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひきずりあげる" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュにあるポケモンを1枚、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "みずかけ" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565126 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [747],
}

export default card
