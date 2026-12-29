import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "３０階建ての ビルを ジャンプで 跳び越す 跳躍力。 炎の パンチが 相手を 焼きつくす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },

	attacks: [
		{
			name: { ja: "わしづかみ" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "バーニングシュート" },
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、相手のポケモン1匹に、150ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564069,
				tcgplayer: 603446,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564069 },
		},
	],
	rarity: "Rare",
	dexId: [257],
}

export default card
