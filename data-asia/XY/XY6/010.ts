import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "テッカニン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "あまりに 高速で 動くため 姿が 見えなくなる ことがある。 樹液に 集まってくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ウイングバズ" },
			effect: { ja: "自分の手札を1枚トラッシュし、相手の山札を上から1枚トラッシュする。この特性は、このポケモンがバトル場にいるなら、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ざんぞうアタック" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の山札から「テッカニン」を2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563619,
				tcgplayer: 603850,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563619,
				tcgplayer: 603850,
			},
		},
	],
	rarity: "Common",
	dexId: [291],
}

export default card
