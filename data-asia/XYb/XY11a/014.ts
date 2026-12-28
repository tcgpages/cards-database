import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "トリトドン" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "大昔は 丈夫な 殻で 体を 守っていたらしい。 海の 浅瀬に 生息する。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラナクシ" },

	attacks: [
		{
			name: { ja: "ねんちゃくは" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、ワザに必要なエネルギーとにげるために必要なエネルギーが、それぞれ無エネルギー1個ぶん多くなる。" },
		},
		{
			name: { ja: "みずのはどう" },
			damage: 60,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562632 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562632 },
		},
	],
	rarity: "Uncommon",
	dexId: [423],
}

export default card
