import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "からだの でんきが たまりすぎると こうげきてきな きもちになる。 しっぽから でんきを にがす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: 40,

	attacks: [
		{
			name: { ja: "でんじゆうどう" },
			cost: [],
			effect: { ja: "自分の山札の雷エネルギーを2枚まで選び、自分のポケモン1匹につける。その後、山札を切る。" },
		},
		{
			name: { ja: "ばくらい" },
			damage: "30×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の雷の基本エネルギーをすべてトラッシュし、トラッシュしたエネルギーの枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699043,
				tcgplayer: 605808,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699043,
				tcgplayer: 605808,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [26],
}

export default card
