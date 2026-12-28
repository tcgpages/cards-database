import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "空気中の マイナスイオンを 吸いこんで 約１００００ボルトの 電気を 吐き出すことがある。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エレキエフェクト" },
			effect: { ja: "このポケモンがいるかぎり、自分の1進化ポケモン全員は、もとのタイプに加え雷タイプも持つ。" },
		},
	],

	attacks: [
		{
			name: { ja: "サンダーブラスト" },
			damage: 80,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563538,
				tcgplayer: 603937,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563538,
				tcgplayer: 603937,
			},
		},
	],
	rarity: "Rare",
	dexId: [135],
}

export default card
