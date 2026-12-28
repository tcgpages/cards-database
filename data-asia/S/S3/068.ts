import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "鋼の 鎧を 身に まとう。 重そうに 見えるが 最大 ３００キロの 速度で 飛べるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メタルアームズ" },
			damage: "10+",
			cost: ["Metal"],
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、40ダメージ追加。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 80,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568774 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [227],
}

export default card
