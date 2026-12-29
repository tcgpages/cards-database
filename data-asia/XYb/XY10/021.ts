import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ガメノデス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "手足にも 脳が あり 勝手に 動けるが 普段は 頭の ガメノデスの 命令に 従う。" },
	stage: "Stage1",
	evolveFrom: { ja: "カメテテ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハンドブロック" },
			effect: { ja: "この特性は、場に自分のスタジアムが出ているなら、はたらく。このポケモンがいるかぎり、相手は手札から特殊エネルギーを出してつけられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562963,
				tcgplayer: 602905,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562963 },
		},
	],
	rarity: "Common",
	dexId: [689],
}

export default card
