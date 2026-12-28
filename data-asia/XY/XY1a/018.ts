import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "サニーゴ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "どんどん 育っては 生えかわる 頭の 先は きれいなので 宝物として 人気が高い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リフレッシュ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復し、特殊状態もすべて回復する。" },
		},
		{
			name: { ja: "とげラッシュ" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564508,
				tcgplayer: 603096,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564508 },
		},
	],
	rarity: "Common",
	dexId: [222],
}

export default card
