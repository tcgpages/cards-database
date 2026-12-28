import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヌメラ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 40,
	types: ["Dragon"],

	description: { ja: "ヌメヌメの 粘膜で 覆われた 体は 敵の パンチや キックを ヌルリと 滑らせてしまうのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "みずまし" },
			effect: { ja: "この特性は、自分の手札から水エネルギーをこのポケモンにつけるたび、1回使える。自分の山札から「ヌメラ」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 10,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563570,
				tcgplayer: 603930,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563570 },
		},
	],
	rarity: "Common",
	dexId: [704],
}

export default card
