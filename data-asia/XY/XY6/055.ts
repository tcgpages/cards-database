import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "鉄のような 硬い よろいに 覆われている。 時速３００キロの スピードで 大空を 飛び回る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ふきぬける" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563664,
				tcgplayer: 603866,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563664,
				tcgplayer: 603866,
			},
		},
	],
	rarity: "Common",
	dexId: [227],
}

export default card
