import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "デンチュラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning", "Grass"],

	description: { ja: "敵に 襲われると 電気を 帯びた 糸を たくさん 吐き出して 電気の バリアを 作る。" },
	stage: "Stage1",
	evolveFrom: { ja: "バチュル" },

	attacks: [
		{
			name: { ja: "ダブルスレッド" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを2匹選び、それぞれに30ダメージ。このワザのダメージは、ベンチポケモンに与えても、弱点・抵抗力の計算をする。" },
		},
		{
			name: { ja: "エレキネット" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562640,
				tcgplayer: 603223,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562640,
				tcgplayer: 603223,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [596],
}

export default card
