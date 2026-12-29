import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "エンテイが ほえると 世界の どこかの 火山が 噴火すると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もえるほうこう" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から4枚トラッシュし、その中の炎エネルギーをすべて、自分のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "コンバットブレイズ" },
			damage: "20+",
			cost: ["Fire", "Fire"],
			effect: { ja: "相手のベンチポケモンの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563526,
				tcgplayer: 603916,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563526 },
		},
	],
	rarity: "Uncommon",
	dexId: [244],
}

export default card
