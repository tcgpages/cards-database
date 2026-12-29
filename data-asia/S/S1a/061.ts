import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "身軽さを 活かした 戦法で 相手の 体力を 奪ってから 華麗な 大技を 決める。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふきながし" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。" },
		},
		{
			name: { ja: "スピードアタック" },
			damage: 30,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570244 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [701],
}

export default card
